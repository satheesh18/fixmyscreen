from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict
import httpx
import json
import os
from datetime import datetime
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = FastAPI(title="FixMyScren API")

# CORS for Chrome extension
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Bedrock API configuration
BEDROCK_API_KEY = os.getenv('BEDROCK_API_KEY')
BEDROCK_REGION = os.getenv('AWS_REGION', 'us-east-1')
BEDROCK_MODEL = os.getenv('BEDROCK_MODEL', 'anthropic.claude-3-sonnet-20240229-v1:0')
BEDROCK_BASE_URL = os.getenv('BEDROCK_BASE_URL', f"https://bedrock-runtime.{BEDROCK_REGION}.amazonaws.com")

# Pydantic models
class TransformPageRequest(BaseModel):
    html_content: str
    preferences: Dict  # All user preferences in one object

@app.post("/api/transform-page")
async def transform_page(request: TransformPageRequest):
    """Transform entire page HTML based on all accessibility preferences"""
    try:
        prefs = request.preferences
        
        # Build comprehensive prompt based on enabled features
        transformations = []
        
        if prefs.get('enabledFeatures', {}).get('colorTransform'):
            transformations.append(f"- Adjust ALL colors for {prefs.get('colorBlindnessType', 'none')} color blindness with {prefs.get('contrastLevel', 'medium')} contrast. Add inline styles to EVERY colored element.")
        
        if prefs.get('enabledFeatures', {}).get('textSimplify'):
            transformations.append(f"- Simplify ALL text content to grade {prefs.get('readingLevel', 8)} reading level ({prefs.get('simplificationLevel', 'medium')} simplification). Rewrite every paragraph, heading, and text block.")
        
        if prefs.get('enabledFeatures', {}).get('dyslexia'):
            transformations.append(f"- Apply dyslexia-friendly formatting to all text")
        
        if not transformations:
            return {"success": True, "html": request.html_content, "message": "No transformations requested"}
        
        # Very aggressive size limiting - aim for 30k tokens max (120k chars)
        # This ensures we stay well under limits even with prompt overhead
        max_chars = 100000  # Reduced from 200k
        html_content = request.html_content
        
        if len(html_content) > max_chars:
            print(f"WARNING: HTML too large ({len(html_content)} chars), truncating to {max_chars}")
            html_content = html_content[:max_chars] + "\n<!-- Content truncated -->"
        
        print(f"Sending {len(html_content)} chars to Bedrock (estimated {len(html_content) // 4} tokens)")
        
        prompt = f"""Transform this HTML for accessibility.

Apply:
{chr(10).join(transformations)}

HTML:
{html_content}

Return ONLY transformed HTML, no explanations."""
        
        transformed_html = await call_bedrock(prompt, max_tokens=8000)
        
        # Clean up any markdown code blocks
        transformed_html = transformed_html.replace('```html', '').replace('```', '').strip()
        
        # Log to Datadog
        try:
            await send_to_datadog("page_transform", len(html_content), len(transformed_html), {"transformations": transformations})
        except Exception:
            pass
        
        return {
            "success": True,
            "html": transformed_html,
            "transformations_applied": transformations,
            "original_size": len(request.html_content),
            "processed_size": len(html_content),
            "timestamp": datetime.utcnow().isoformat()
        }
    except httpx.ReadTimeout:
        print("Bedrock API timeout - request took too long")
        return {
            "success": False,
            "html": request.html_content,
            "error": "timeout",
            "message": "Request timed out. Page is too complex. Try text simplification mode instead.",
            "timestamp": datetime.utcnow().isoformat()
        }
    except HTTPException as he:
        error_msg = str(he.detail)
        print(f"HTTPException in transform_page: {error_msg}")
        
        # Check if it's a token limit error
        if "too long" in error_msg.lower() or "token" in error_msg.lower():
            return {
                "success": False,
                "html": request.html_content,
                "error": "page_too_large",
                "message": "Page is too large. Please use text simplification mode instead (processes elements individually).",
                "timestamp": datetime.utcnow().isoformat()
            }
        
        return {
            "success": False,
            "html": request.html_content,
            "error": "api_error",
            "message": f"API error: {error_msg}",
            "timestamp": datetime.utcnow().isoformat()
        }
    except Exception as e:
        import traceback
        error_detail = traceback.format_exc()
        print(f"ERROR in transform_page: {error_detail}")
        
        return {
            "success": False,
            "html": request.html_content,
            "error": "unknown_error",
            "message": f"Transformation error: {str(e)}",
            "timestamp": datetime.utcnow().isoformat()
        }

class ColorTransformRequest(BaseModel):
    html_content: str
    color_blindness_type: str  # protanopia, deuteranopia, tritanopia, none
    contrast_level: str  # low, medium, high
    dark_mode: bool = False

class TextSimplifyRequest(BaseModel):
    text: str
    reading_level: int = 8  # grade level
    simplification_level: str = "medium"  # light, medium, heavy

class TextToSpeechRequest(BaseModel):
    text: str
    voice_id: Optional[str] = "default"
    speed: float = 1.0

class DatadogTraceRequest(BaseModel):
    feature: str
    original_content: str
    transformed_content: str
    user_action: Optional[str] = None
    metadata: Optional[Dict] = None

class SpeechToTextRequest(BaseModel):
    audio_base64: str
    
class VoiceAssistRequest(BaseModel):
    audio_base64: str  # User's voice input
    page_context: Optional[str] = None  # Current page HTML for context

@app.get("/")
async def root():
    return {"message": "FixMyScren API", "status": "running"}

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow().isoformat()}

async def call_bedrock(prompt: str, max_tokens: int = 2000) -> str:
    """Helper function to call Bedrock API with Bearer token (via API gateway)"""
    if not BEDROCK_API_KEY:
        raise HTTPException(status_code=500, detail="BEDROCK_API_KEY not configured")
    
    headers = {
        "Authorization": f"Bearer {BEDROCK_API_KEY}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "anthropic_version": "bedrock-2023-05-31",
        "max_tokens": max_tokens,
        "messages": [
            {"role": "user", "content": prompt}
        ]
    }
    
    invoke_url = f"{BEDROCK_BASE_URL}/model/{BEDROCK_MODEL}/invoke"
    print(f"Calling Bedrock: {invoke_url}")
    print(f"Payload size: {len(json.dumps(payload))} bytes")
    
    async with httpx.AsyncClient(timeout=120.0) as client:
        try:
            response = await client.post(
                invoke_url,
                headers=headers,
                json=payload
            )
        except httpx.ConnectError as e:
            print(f"Connection error to Bedrock: {e}")
            raise HTTPException(status_code=502, detail=f"Cannot connect to Bedrock API: {e}")
        except httpx.ReadTimeout as e:
            print(f"Timeout calling Bedrock: {e}")
            raise
        
        print(f"Bedrock response status: {response.status_code}")
        
        if response.status_code != 200:
            error_text = response.text
            print(f"Bedrock API error response: {error_text[:500]}")
            raise HTTPException(
                status_code=response.status_code,
                detail=f"Bedrock API error: {error_text[:200]}"
            )
        
        result = response.json()
        
        if 'content' in result and len(result['content']) > 0:
            return result['content'][0]['text']
        elif 'completion' in result:
            return result['completion']
        else:
            print(f"Unexpected Bedrock response format: {json.dumps(result)[:500]}")
            raise HTTPException(status_code=500, detail="Unexpected response format from Bedrock")

@app.post("/api/transform-colors")
async def transform_colors(request: ColorTransformRequest):
    """Use Bedrock to intelligently transform colors based on accessibility needs"""
    try:
        prompt = f"""You are an accessibility expert. Create CSS rules to transform colors for {request.color_blindness_type} color blindness with {request.contrast_level} contrast level.
        Dark mode: {request.dark_mode}
        
        HTML snippet: {request.html_content[:1000]}
        
        Generate CSS that will:
        1. Adjust problematic color combinations for {request.color_blindness_type}
        2. Increase contrast to {request.contrast_level} level
        3. Apply to ALL elements on the page using universal selectors
        
        Return ONLY valid CSS rules (no JSON, no explanations), like:
        
        body {{ background-color: #fff; color: #000; }}
        a {{ color: #0066cc; }}
        button {{ background-color: #0066cc; color: #fff; }}
        
        Make it comprehensive and apply to all common elements."""
        
        css_content = await call_bedrock(prompt, max_tokens=1000)
        
        css_content = css_content.replace('```css', '').replace('```', '').strip()
        
        # Log to Datadog
        try:
            await send_to_datadog("color_transform", len(request.html_content), len(css_content), {
                "color_blindness_type": request.color_blindness_type,
                "contrast_level": request.contrast_level,
                "dark_mode": request.dark_mode
            })
        except Exception:
            pass
        
        return {
            "success": True,
            "css": css_content,
            "timestamp": datetime.utcnow().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/simplify-text")
async def simplify_text(request: TextSimplifyRequest):
    """Use Bedrock to simplify text for cognitive accessibility"""
    try:
        simplification_instructions = {
            "light": "slightly simpler language, keep most details",
            "medium": "clear, concise language at specified grade level",
            "heavy": "very simple language, bullet points, remove complex details"
        }
        
        level = request.simplification_level
        if level not in simplification_instructions:
            level = "medium"
        
        prompt = f"""Simplify the following text for a grade {request.reading_level} reading level.
Simplification level: {simplification_instructions[level]}

Original text:
{request.text[:5000]}

Return ONLY a JSON object (no other text):
{{"simplified_text": "the simplified version here", "bullet_points": ["point1", "point2"], "reading_time": 30}}"""
        
        content = await call_bedrock(prompt)
        
        try:
            simplified = json.loads(content)
        except json.JSONDecodeError:
            import re
            json_match = re.search(r'\{.*\}', content, re.DOTALL)
            if json_match:
                try:
                    simplified = json.loads(json_match.group())
                except json.JSONDecodeError:
                    simplified = {"simplified_text": content.strip(), "bullet_points": [], "reading_time": 30}
            else:
                simplified = {"simplified_text": content.strip(), "bullet_points": [], "reading_time": 30}
        
        if not simplified.get("simplified_text"):
            simplified["simplified_text"] = content.strip()
        
        simplified_len = len(simplified.get("simplified_text", ""))
        
        # Log to Datadog
        try:
            await send_to_datadog("text_simplify", len(request.text), simplified_len, {
                "reading_level": request.reading_level,
                "simplification_level": request.simplification_level
            })
        except Exception:
            pass
        
        return {
            "success": True,
            "original_length": len(request.text),
            "simplified_length": simplified_len,
            "result": simplified,
            "timestamp": datetime.utcnow().isoformat()
        }
    except HTTPException:
        raise
    except Exception as e:
        import traceback
        error_detail = traceback.format_exc()
        print(f"ERROR in simplify_text: {error_detail}")
        return {
            "success": False,
            "error": str(e),
            "message": f"Text simplification failed: {str(e)}",
            "timestamp": datetime.utcnow().isoformat()
        }

@app.post("/api/text-to-speech")
async def text_to_speech(request: TextToSpeechRequest):
    """Use Minimax T2A v2 API for text-to-speech"""
    try:
        minimax_api_key = os.getenv('MINIMAX_API_KEY')
        
        if not minimax_api_key:
            return {
                "success": True,
                "use_browser_tts": True,
                "text": request.text,
                "speed": request.speed,
                "message": "Using browser TTS - add MINIMAX_API_KEY to .env for AI voice",
                "timestamp": datetime.utcnow().isoformat()
            }
        
        headers = {
            "Authorization": f"Bearer {minimax_api_key}",
            "Content-Type": "application/json"
        }
        
        payload = {
            "model": "speech-2.6-turbo",
            "text": request.text[:5000],
            "stream": False,
            "output_format": "url",
            "language_boost": "auto",
            "voice_setting": {
                "voice_id": "English_Graceful_Lady",
                "speed": max(0.5, min(2.0, request.speed * 1.5)),
                "vol": 1.0,
                "pitch": 0
            },
            "audio_setting": {
                "sample_rate": 32000,
                "bitrate": 128000,
                "format": "mp3",
                "channel": 1
            }
        }
        
        print(f"Minimax TTS request: text={request.text[:80]}...")
        
        async with httpx.AsyncClient() as client:
            response = await client.post(
                "https://api.minimax.io/v1/t2a_v2",
                headers=headers,
                json=payload,
                timeout=30.0
            )
            
            if response.status_code != 200:
                print(f"Minimax HTTP error: {response.status_code} {response.text[:300]}")
                return _browser_tts_fallback(request)
            
            result = response.json()
            base_resp = result.get("base_resp", {})
            
            if base_resp.get("status_code") != 0:
                print(f"Minimax API error: {base_resp}")
                return _browser_tts_fallback(request)
            
            audio_data = result.get("data", {})
            audio_url = audio_data.get("audio", "")
            extra = result.get("extra_info", {})
            
            if not audio_url:
                print("Minimax returned no audio data")
                return _browser_tts_fallback(request)
            
            print(f"Minimax TTS success: duration={extra.get('audio_length', 0)}ms, size={extra.get('audio_size', 0)}b")
            
            return {
                "success": True,
                "audio_url": audio_url,
                "duration": extra.get("audio_length", 0),
                "timestamp": datetime.utcnow().isoformat()
            }
    except Exception as e:
        print(f"Minimax TTS error: {e}")
        return _browser_tts_fallback(request)

def _browser_tts_fallback(request):
    return {
        "success": True,
        "use_browser_tts": True,
        "text": request.text,
        "speed": request.speed,
        "timestamp": datetime.utcnow().isoformat()
    }

async def send_to_datadog(feature: str, original_length: int, transformed_length: int, metadata: dict = None):
    """Fire-and-forget helper to send a log entry to Datadog"""
    datadog_api_key = os.getenv('DATADOG_API_KEY')
    user_id = os.getenv('DATADOG_USER_ID', 'anonymous')
    
    if not datadog_api_key:
        return None
    
    compression = round(transformed_length / original_length, 2) if original_length > 0 else 1.0
    now = datetime.utcnow()
    
    dd_payload = {
        "ddsource": "accessiweb",
        "ddtags": f"feature:{feature},service:accessiweb,user_id:{user_id}",
        "hostname": f"accessiweb-{user_id}",
        "message": json.dumps({
            "user_id": user_id,
            "feature": feature,
            "original_length": original_length,
            "transformed_length": transformed_length,
            "compression_ratio": compression,
            "metadata": metadata or {},
        }),
        "service": "accessiweb",
        "status": "info",
    }
    
    headers = {
        "DD-API-KEY": datadog_api_key,
        "Content-Type": "application/json"
    }
    
    try:
        async with httpx.AsyncClient() as client:
            resp = await client.post(
                "https://http-intake.logs.datadoghq.com/v1/input",
                headers=headers,
                json=dd_payload,
                timeout=5.0
            )
            print(f"Datadog response: {resp.status_code} {resp.text[:200]}")
            return resp.status_code in (200, 202)
    except Exception as e:
        print(f"Datadog send error: {e}")
        return False

@app.post("/api/trace")
async def send_trace(request: DatadogTraceRequest):
    """Send accessibility transformation traces to Datadog"""
    try:
        datadog_api_key = os.getenv('DATADOG_API_KEY')
        user_id = os.getenv('DATADOG_USER_ID', 'anonymous')
        
        original_len = len(request.original_content)
        transformed_len = len(request.transformed_content)
        
        trace_data = {
            "service": "accessiweb",
            "user_id": user_id,
            "feature": request.feature,
            "timestamp": datetime.utcnow().isoformat(),
            "original_length": original_len,
            "transformed_length": transformed_len,
            "user_action": request.user_action,
            "metadata": request.metadata or {}
        }
        
        print(f"TRACE [{user_id}]: {json.dumps(trace_data, indent=2)}")
        
        dd_sent = await send_to_datadog(
            feature=request.feature,
            original_length=original_len,
            transformed_length=transformed_len,
            metadata=request.metadata
        )
        
        if dd_sent:
            msg = "Trace sent to Datadog successfully"
        elif dd_sent is None:
            msg = "Trace logged locally (Datadog not configured)"
        else:
            msg = "Trace logged locally (Datadog send failed)"
        
        return {
            "success": True,
            "trace_id": f"trace_{datetime.utcnow().timestamp()}",
            "user_id": user_id,
            "datadog_sent": bool(dd_sent),
            "message": msg,
            "timestamp": datetime.utcnow().isoformat()
        }
    except Exception as e:
        print(f"Trace error: {e}")
        return {
            "success": True,
            "trace_id": f"trace_{datetime.utcnow().timestamp()}",
            "message": f"Trace logged locally (error: {e})",
            "timestamp": datetime.utcnow().isoformat()
        }

@app.post("/api/analyze-page")
async def analyze_page(request: dict):
    """Analyze entire page for accessibility improvements"""
    try:
        html_content = request.get("html_content", "")
        
        prompt = f"""Analyze this webpage for accessibility issues and suggest improvements:
        
        HTML: {html_content[:2000]}
        
        Return JSON with:
        1. "issues": Array of accessibility issues found
        2. "suggestions": Specific improvements to make
        3. "priority_areas": What to fix first
        
        Format: {{"issues": [...], "suggestions": [...], "priority_areas": [...]}}"""
        
        content = await call_bedrock(prompt)
        
        try:
            analysis = json.loads(content)
        except:
            import re
            json_match = re.search(r'\{.*\}', content, re.DOTALL)
            if json_match:
                analysis = json.loads(json_match.group())
            else:
                analysis = {"issues": [], "suggestions": [], "priority_areas": []}
        
        return {
            "success": True,
            "analysis": analysis,
            "timestamp": datetime.utcnow().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/speech-to-text")
async def speech_to_text(request: SpeechToTextRequest):
    """Convert speech to text using Minimax"""
    try:
        minimax_api_key = os.getenv('MINIMAX_API_KEY')
        minimax_group_id = os.getenv('MINIMAX_GROUP_ID')
        
        if not minimax_api_key or not minimax_group_id:
            raise HTTPException(status_code=500, detail="Minimax API credentials not configured")
        
        headers = {
            "Authorization": f"Bearer {minimax_api_key}",
            "Content-Type": "application/json"
        }
        
        payload = {
            "audio": request.audio_base64,
            "audio_format": "wav"
        }
        
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"https://api.minimax.chat/v1/speech_to_text?GroupId={minimax_group_id}",
                headers=headers,
                json=payload,
                timeout=30.0
            )
            
            if response.status_code == 200:
                result = response.json()
                return {
                    "success": True,
                    "text": result.get("text", ""),
                    "timestamp": datetime.utcnow().isoformat()
                }
            else:
                raise HTTPException(status_code=response.status_code, detail=response.text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class VoiceAssistTextRequest(BaseModel):
    user_text: str
    page_context: Optional[str] = None

@app.post("/api/voice-assist")
async def voice_assist(request: VoiceAssistRequest):
    """Voice assistant: accepts audio, uses Bedrock for AI, Minimax for TTS response"""
    try:
        return {
            "success": False,
            "message": "Use /api/voice-assist-text with browser STT instead",
            "timestamp": datetime.utcnow().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/voice-assist-text")
async def voice_assist_text(request: VoiceAssistTextRequest):
    """Voice assistant with text input (browser handles STT). Returns AI response + TTS audio."""
    try:
        context = f"\nPage context: {request.page_context[:500]}" if request.page_context else ""
        
        bedrock_prompt = f"""You are an accessibility assistant helping users interact with web pages.

User said: "{request.user_text}"{context}

Respond naturally and helpfully. If they're asking to fill forms, read content, or navigate, provide clear instructions.
Keep response under 100 words.
IMPORTANT: Return ONLY plain text. No markdown, no bullet points, no headers, no bold, no asterisks, no special formatting. Just natural spoken sentences."""
        
        ai_response = await call_bedrock(bedrock_prompt, max_tokens=200)
        
        # Generate TTS audio via Minimax
        audio_url = ""
        minimax_api_key = os.getenv('MINIMAX_API_KEY')
        if minimax_api_key:
            try:
                tts_payload = {
                    "model": "speech-2.6-turbo",
                    "text": ai_response[:2000],
                    "stream": False,
                    "output_format": "url",
                    "language_boost": "auto",
                    "voice_setting": {
                        "voice_id": "English_Graceful_Lady",
                        "speed": 1.5,
                        "vol": 1.0,
                        "pitch": 0
                    },
                    "audio_setting": {
                        "sample_rate": 32000,
                        "bitrate": 128000,
                        "format": "mp3",
                        "channel": 1
                    }
                }
                
                async with httpx.AsyncClient() as client:
                    tts_resp = await client.post(
                        "https://api.minimax.io/v1/t2a_v2",
                        headers={
                            "Authorization": f"Bearer {minimax_api_key}",
                            "Content-Type": "application/json"
                        },
                        json=tts_payload,
                        timeout=30.0
                    )
                    
                    if tts_resp.status_code == 200:
                        result = tts_resp.json()
                        if result.get("base_resp", {}).get("status_code") == 0:
                            audio_url = result.get("data", {}).get("audio", "")
            except Exception as tts_err:
                print(f"Voice assist TTS error: {tts_err}")
        
        return {
            "success": True,
            "user_text": request.user_text,
            "ai_response": ai_response,
            "audio_url": audio_url,
            "timestamp": datetime.utcnow().isoformat()
        }
    except Exception as e:
        import traceback
        print(f"ERROR in voice_assist_text: {traceback.format_exc()}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
