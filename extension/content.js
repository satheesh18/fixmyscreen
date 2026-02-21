// Content script - runs on every page
let currentSettings = null;
let originalStyles = new Map();
let isProcessing = false;

// Initialize
console.log('FixMyScren content script loaded');
init();

async function init() {
  console.log('FixMyScren: Initializing...');
  try {
    currentSettings = await getSettings();
    console.log('FixMyScren: Current settings:', currentSettings);
    
    // Only auto-apply CSS-only features on load (dyslexia, motor assist)
    // Don't auto-trigger API calls on every page load
    if (currentSettings?.enabledFeatures?.dyslexia) {
      applyDyslexiaMode();
    }
    if (currentSettings?.enabledFeatures?.motorAssist) {
      applyMotorAssist();
    }
  } catch (e) {
    console.error('FixMyScren: Error loading settings:', e);
    currentSettings = getDefaultSettings();
  }
  
  chrome.storage.onChanged.addListener((changes) => {
    if (changes.settings) {
      console.log('FixMyScren: Settings changed');
      const oldSettings = currentSettings;
      currentSettings = changes.settings.newValue;
      
      if (currentSettings?.enabledFeatures?.dyslexia) {
        applyDyslexiaMode();
      } else {
        const el = document.getElementById('accessiweb-dyslexia');
        if (el) el.remove();
      }
      if (currentSettings?.enabledFeatures?.motorAssist) {
        applyMotorAssist();
      } else {
        const el = document.getElementById('accessiweb-motor');
        if (el) el.remove();
      }
      if (!currentSettings?.enabledFeatures?.colorTransform) {
        const el = document.getElementById('accessiweb-colors');
        if (el) el.remove();
      }
    }
  });
  
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('FixMyScren: Received message:', request.action);
    
    if (request.action === 'readPage') {
      const pageText = document.body.innerText;
      speakText(pageText);
      sendResponse({ success: true });
      return true;
    }
    
    if (request.action === 'stopReading') {
      stopAllAudio();
      sendResponse({ success: true });
      return true;
    }
    
    if (request.action === 'simplifyNow') {
      simplifyPageTextSmart().then(() => {
        sendResponse({ success: true });
      }).catch((err) => {
        console.error('FixMyScren: Simplify error:', err);
        sendResponse({ success: false, error: err.message });
      });
      return true;
    }
    
    if (request.action === 'applyColorTransform') {
      applyColorTransformation().then(() => {
        sendResponse({ success: true });
      }).catch((err) => {
        console.error('FixMyScren: Color transform error:', err);
        sendResponse({ success: false, error: err.message });
      });
      return true;
    }
    
    if (request.action === 'removeColorTransform') {
      const styleEl = document.getElementById('accessiweb-colors');
      if (styleEl) styleEl.remove();
      showNotification('Color transformation removed', 'success');
      sendResponse({ success: true });
      return true;
    }
    
    if (request.action === 'applyFeatures') {
      applyAccessibilityFeatures().then(() => {
        sendResponse({ success: true });
      }).catch((err) => {
        sendResponse({ success: false, error: err.message });
      });
      return true;
    }
    
    return true;
  });
  
  setupVoiceCommands();
}

async function getSettings() {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ action: 'getSettings' }, (settings) => {
      if (chrome.runtime.lastError) {
        console.error('FixMyScren: Error getting settings:', chrome.runtime.lastError);
      }
      resolve(settings || getDefaultSettings());
    });
  });
}

function getDefaultSettings() {
  return {
    profile: 'custom',
    colorBlindnessType: 'none',
    contrastLevel: 'medium',
    darkMode: false,
    dyslexiaMode: false,
    dyslexiaFont: 'OpenDyslexic',
    letterSpacing: 1,
    lineSpacing: 1.5,
    wordSpacing: 1,
    simplifyText: false,
    readingLevel: 8,
    simplificationLevel: 'medium',
    voiceEnabled: false,
    voiceSpeed: 1.0,
    motorAssist: false,
    clickTargetSize: 1,
    enabledFeatures: {
      colorTransform: false,
      dyslexia: false,
      textSimplify: false,
      voice: false,
      motorAssist: false
    }
  };
}

async function applyAccessibilityFeatures() {
  console.log('FixMyScren: applyAccessibilityFeatures called');
  
  if (!currentSettings || !currentSettings.enabledFeatures) {
    console.log('FixMyScren: Settings not loaded yet, skipping');
    return;
  }
  
  const features = currentSettings.enabledFeatures;
  console.log('FixMyScren: Enabled features:', features);
  
  if (isProcessing) {
    console.log('FixMyScren: Already processing, skipping');
    return;
  }
  isProcessing = true;
  
  try {
    if (features.textSimplify && !features.colorTransform) {
      console.log('FixMyScren: Using smart text simplification');
      await simplifyPageTextSmart();
    } else if (features.colorTransform || features.textSimplify) {
      console.log('FixMyScren: Using full page transformation');
      await transformEntirePage();
    }
    
    if (features.dyslexia) {
      console.log('FixMyScren: Applying dyslexia mode');
      applyDyslexiaMode();
    }
    
    if (features.motorAssist) {
      console.log('FixMyScren: Applying motor assist');
      applyMotorAssist();
    }
  } catch (error) {
    console.error('FixMyScren: Error applying features:', error);
  } finally {
    isProcessing = false;
  }
}

async function simplifyPageTextSmart() {
  console.log('FixMyScren: Smart text simplification starting...');
  console.log('FixMyScren: Current settings:', currentSettings);
  
  // Get all text-heavy elements
  const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, td, th, blockquote, figcaption');
  
  // Filter to elements with substantial text
  const elementsToProcess = Array.from(textElements).filter(el => {
    const text = el.textContent.trim();
    return text.length > 50 && !el.dataset.simplified && el.children.length === 0;
  });
  
  console.log(`FixMyScren: Found ${elementsToProcess.length} text elements to simplify`);
  
  if (elementsToProcess.length === 0) {
    showNotification('No text to simplify on this page', 'info');
    return;
  }
  
  // Use default values if settings not loaded
  const readingLevel = currentSettings?.readingLevel || 8;
  const simplificationLevel = currentSettings?.simplificationLevel || 'medium';
  
  console.log(`FixMyScren: Using reading level ${readingLevel}, simplification ${simplificationLevel}`);
  
  // Limit to first 50 elements to avoid overwhelming the API
  const limitedElements = elementsToProcess.slice(0, 50);
  
  showLoadingIndicator(`Simplifying ${limitedElements.length} text blocks...`);
  
  try {
    let processed = 0;
    let failed = 0;
    const batchSize = 5;
    
    for (let i = 0; i < limitedElements.length; i += batchSize) {
      const batch = limitedElements.slice(i, i + batchSize);
      
      await Promise.all(batch.map(async (element) => {
        const text = element.textContent.trim();
        
        try {
          console.log(`Simplifying text: "${text.substring(0, 50)}..."`);
          
          const response = await new Promise((resolve, reject) => {
            chrome.runtime.sendMessage({
              action: 'simplifyText',
              data: {
                text: text,
                reading_level: readingLevel,
                simplification_level: simplificationLevel
              }
            }, (response) => {
              if (chrome.runtime.lastError) {
                console.error('Chrome runtime error:', chrome.runtime.lastError);
                reject(chrome.runtime.lastError);
              } else {
                console.log('Simplify response:', response);
                resolve(response);
              }
            });
          });
          
          if (response && response.success) {
            element.textContent = response.result.simplified_text;
            element.dataset.simplified = 'true';
            element.title = 'Original: ' + text.substring(0, 100) + '...';
            processed++;
          } else {
            console.error('Simplification failed:', response);
            failed++;
          }
        } catch (error) {
          console.error('Simplification error:', error);
          failed++;
        }
      }));
      
      // Update progress
      showLoadingIndicator(`Simplified ${processed}/${limitedElements.length} blocks...`);
      
      // Small delay between batches
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    hideLoadingIndicator();
    
    if (processed > 0) {
      showNotification(`Simplified ${processed} text blocks!${failed > 0 ? ` (${failed} failed)` : ''}`, 'success');
      sendTrace('text_simplify', `${limitedElements.length} elements`, `${processed} simplified, ${failed} failed`);
    } else {
      showNotification('Simplification failed. Is the backend running?', 'error');
    }
    
    console.log(`FixMyScren: Smart text simplification complete. Processed: ${processed}, Failed: ${failed}`);
  } catch (error) {
    console.error('Smart simplification error:', error);
    hideLoadingIndicator();
    showNotification('Simplification failed. Please try again.', 'error');
  }
}

async function transformEntirePage() {
  console.log('FixMyScren: Transforming entire page...');
  
  try {
    let htmlContent = '';
    
    const mainContent = document.querySelector('main, article, [role="main"], .content, #content, .main');
    
    if (mainContent) {
      console.log('FixMyScren: Found main content area');
      htmlContent = mainContent.innerHTML;
    } else {
      htmlContent = document.body.innerHTML;
    }
    
    const maxSize = 100000;
    if (htmlContent.length > maxSize) {
      console.log(`FixMyScren: Content too large (${htmlContent.length} chars), truncating to ${maxSize}`);
      htmlContent = htmlContent.substring(0, maxSize);
    }
    
    console.log(`FixMyScren: Sending ${htmlContent.length} characters for transformation`);
    
    showLoadingIndicator('Transforming page...');
    
    const response = await new Promise((resolve, reject) => {
      chrome.runtime.sendMessage({
        action: 'transformPage',
        data: {
          html_content: htmlContent,
          preferences: currentSettings
        }
      }, (resp) => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve(resp);
        }
      });
    });
    
    hideLoadingIndicator();
    
    if (response && response.success) {
      console.log('FixMyScren: Page transformed successfully');
      console.log('Transformations applied:', response.transformations_applied);
      
      if (mainContent) {
        mainContent.innerHTML = response.html;
      } else {
        document.body.innerHTML = response.html;
      }
      
      if (currentSettings?.enabledFeatures?.dyslexia) {
        applyDyslexiaMode();
      }
      if (currentSettings?.enabledFeatures?.motorAssist) {
        applyMotorAssist();
      }
      
      createFloatingWidget();
      showNotification('Page transformed successfully!', 'success');
      sendTrace('page_transform', htmlContent.substring(0, 500), response.html.substring(0, 500));
    } else if (response && response.error) {
      console.error('FixMyScren: Transformation failed', response);
      
      if ((response.error === 'page_too_large' || response.error === 'timeout') && 
          currentSettings?.enabledFeatures?.textSimplify) {
        showNotification('Page too large. Switching to smart text simplification...', 'info');
        const originalColorSetting = currentSettings.enabledFeatures.colorTransform;
        currentSettings.enabledFeatures.colorTransform = false;
        await simplifyPageTextSmart();
        currentSettings.enabledFeatures.colorTransform = originalColorSetting;
      } else {
        showNotification(response.message || 'Transformation failed', 'error');
      }
    } else {
      console.error('FixMyScren: Transformation failed', response);
      showNotification('Transformation failed. Please try again.', 'error');
    }
  } catch (error) {
    console.error('Transform error:', error);
    hideLoadingIndicator();
    showNotification('Transformation error. Is the backend running?', 'error');
  }
}

async function applyColorTransformation() {
  const htmlContent = document.documentElement.outerHTML.substring(0, 5000);
  const colorType = currentSettings?.colorBlindnessType || 'deuteranopia';
  const contrastLevel = currentSettings?.contrastLevel || 'high';
  const darkMode = currentSettings?.darkMode || false;
  
  console.log(`FixMyScren: Applying color transform for ${colorType}, contrast=${contrastLevel}, dark=${darkMode}`);
  showLoadingIndicator('Adjusting colors...');
  
  try {
    const response = await new Promise((resolve, reject) => {
      chrome.runtime.sendMessage({
        action: 'transformColors',
        data: {
          html_content: htmlContent,
          color_blindness_type: colorType,
          contrast_level: contrastLevel,
          dark_mode: darkMode
        }
      }, (resp) => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve(resp);
        }
      });
    });
    
    hideLoadingIndicator();
    
    if (response && response.success) {
      applyColorCSS(response.css);
      sendTrace('color_transform', htmlContent, response.css);
      showNotification('Colors adjusted successfully!', 'success');
    } else {
      showNotification(response?.message || 'Color adjustment failed', 'error');
    }
  } catch (error) {
    console.error('Color transform error:', error);
    hideLoadingIndicator();
    showNotification('Color adjustment error. Is the backend running?', 'error');
  }
}

function applyColorCSS(css) {
  // Remove existing accessibility color styles
  let styleEl = document.getElementById('accessiweb-colors');
  if (styleEl) styleEl.remove();
  
  // Create new style element
  styleEl = document.createElement('style');
  styleEl.id = 'accessiweb-colors';
  styleEl.textContent = css;
  
  document.head.appendChild(styleEl);
}

function applyDyslexiaMode() {
  let styleEl = document.getElementById('accessiweb-dyslexia');
  if (styleEl) styleEl.remove();
  
  styleEl = document.createElement('style');
  styleEl.id = 'accessiweb-dyslexia';
  
  const dyslexiaFont = currentSettings?.dyslexiaFont || 'OpenDyslexic';
  const letterSpacing = currentSettings?.letterSpacing || 1;
  const wordSpacing = currentSettings?.wordSpacing || 1;
  const lineSpacing = currentSettings?.lineSpacing || 1.5;
  
  const fontFamily = dyslexiaFont === 'OpenDyslexic' 
    ? 'OpenDyslexic, Arial, sans-serif' 
    : dyslexiaFont === 'Comic Sans MS'
    ? 'Comic Sans MS, Arial, sans-serif'
    : 'Arial, sans-serif';
  
  styleEl.textContent = `
    * {
      font-family: ${fontFamily} !important;
      letter-spacing: ${letterSpacing * 0.05}em !important;
      word-spacing: ${wordSpacing * 0.1}em !important;
      line-height: ${lineSpacing} !important;
    }
    
    p, div, span, li {
      max-width: 70ch !important;
    }
    
    ::selection {
      background-color: #ffeb3b !important;
      color: #000 !important;
    }
  `;
  
  document.head.appendChild(styleEl);
}

async function simplifyPageText() {
  // Only target main content paragraphs, not every div
  const textElements = document.querySelectorAll('article p, main p, [role="main"] p, .content p, p');
  
  // Limit to first 20 paragraphs to avoid API spam
  const elementsToProcess = Array.from(textElements).slice(0, 20);
  
  console.log(`FixMyScren: Simplifying ${elementsToProcess.length} text elements`);
  
  for (const element of elementsToProcess) {
    const text = element.textContent.trim();
    
    // Skip short text, already processed, or elements with children
    if (text.length < 100 || element.dataset.simplified || element.children.length > 0) continue;
    
    // Store original
    if (!originalStyles.has(element)) {
      originalStyles.set(element, element.textContent);
    }
    
    chrome.runtime.sendMessage({
      action: 'simplifyText',
      data: {
        text: text,
        reading_level: currentSettings.readingLevel,
        simplification_level: currentSettings.simplificationLevel
      }
    }, (response) => {
      if (response && response.success) {
        element.textContent = response.result.simplified_text;
        element.dataset.simplified = 'true';
        element.title = 'Original: ' + text.substring(0, 100) + '...';
      }
    });
    
    // Rate limit: wait 200ms between requests
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  
  console.log('FixMyScren: Text simplification complete');
}

function applyMotorAssist() {
  let styleEl = document.getElementById('accessiweb-motor');
  if (styleEl) styleEl.remove();
  
  styleEl = document.createElement('style');
  styleEl.id = 'accessiweb-motor';
  
  const multiplier = currentSettings?.clickTargetSize || 1;
  
  styleEl.textContent = `
    a, button, input, select, textarea {
      min-width: ${44 * multiplier}px !important;
      min-height: ${44 * multiplier}px !important;
      padding: ${8 * multiplier}px !important;
      cursor: pointer !important;
    }
    
    /* Larger focus indicators */
    *:focus {
      outline: 3px solid #2196F3 !important;
      outline-offset: 2px !important;
    }
  `;
  
  document.head.appendChild(styleEl);
}

function setupVoiceCommands() {
  if (!currentSettings?.enabledFeatures?.voice) return;
  
  // Add keyboard shortcut for reading selected text
  document.addEventListener('keydown', (e) => {
    // Alt + R to read selected text
    if (e.altKey && e.key === 'r') {
      const selectedText = window.getSelection().toString();
      if (selectedText) {
        speakText(selectedText);
      }
    }
    
    // Alt + A to read entire page
    if (e.altKey && e.key === 'a') {
      const pageText = document.body.innerText;
      speakText(pageText);
    }
  });
}

function speakText(text) {
  const speed = currentSettings?.voiceSpeed || 1.0;
  
  chrome.runtime.sendMessage({
    action: 'textToSpeech',
    data: {
      text: text,
      speed: speed
    }
  }, (response) => {
    if (chrome.runtime.lastError) {
      console.log('FixMyScren: TTS API unavailable, using browser TTS');
      browserSpeak(text, speed);
      return;
    }
    
    if (response && response.success) {
      if (response.use_browser_tts) {
        browserSpeak(text, speed);
      } else if (response.audio_url) {
        stopAllAudio();
        currentAudio = new Audio(response.audio_url);
        currentAudio.play().catch(() => browserSpeak(text, speed));
      } else {
        browserSpeak(text, speed);
      }
    } else {
      browserSpeak(text, speed);
    }
  });
}

let currentAudio = null;

function browserSpeak(text, speed) {
  stopAllAudio();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = speed;
  speechSynthesis.speak(utterance);
}

function stopAllAudio() {
  speechSynthesis.cancel();
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

function sendTrace(feature, original, transformed) {
  chrome.runtime.sendMessage({
    action: 'sendTrace',
    data: {
      feature: feature,
      original_content: original,
      transformed_content: transformed,
      metadata: {
        url: window.location.href,
        timestamp: new Date().toISOString()
      }
    }
  });
}

// Add floating control widget
function createFloatingWidget() {
  // Remove existing widget if any
  const existingWidget = document.getElementById('accessiweb-widget');
  if (existingWidget) existingWidget.remove();
  
  const widget = document.createElement('div');
  widget.id = 'accessiweb-widget';
  widget.innerHTML = `
    <div class="accessiweb-widget-content">
      <button id="accessiweb-mic" class="accessiweb-mic-btn" title="Voice Assistant (Click to speak)">
        🎤
      </button>
      <button id="accessiweb-toggle" class="accessiweb-toggle-btn" title="FixMyScren Settings">
        ♿
      </button>
    </div>
  `;
  
  // Add styles
  const style = document.createElement('style');
  style.textContent = `
    #accessiweb-widget {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 999999;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    
    .accessiweb-mic-btn, .accessiweb-toggle-btn {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      border: none;
      font-size: 24px;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      transition: all 0.3s ease;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    
    .accessiweb-mic-btn:hover, .accessiweb-toggle-btn:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 16px rgba(0,0,0,0.4);
    }
    
    .accessiweb-mic-btn:active, .accessiweb-toggle-btn:active {
      transform: scale(0.95);
    }
    
    .accessiweb-mic-btn.recording {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      animation: pulse 1.5s infinite;
    }
    
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    
    .accessiweb-notification {
      position: fixed;
      top: 20px;
      right: 20px;
      background: white;
      padding: 16px 24px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
      z-index: 1000000;
      max-width: 300px;
      animation: slideIn 0.3s ease;
    }
    
    @keyframes slideIn {
      from { transform: translateX(400px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    
    .accessiweb-notification.error {
      background: #fee;
      border-left: 4px solid #f44;
    }
    
    .accessiweb-notification.success {
      background: #efe;
      border-left: 4px solid #4f4;
    }
    
    .accessiweb-loading {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(0,0,0,0.8);
      color: white;
      padding: 24px 48px;
      border-radius: 12px;
      z-index: 1000001;
      font-size: 18px;
      display: flex;
      align-items: center;
      gap: 16px;
    }
    
    .accessiweb-spinner {
      width: 24px;
      height: 24px;
      border: 3px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(widget);
  
  // Attach event listeners
  document.getElementById('accessiweb-toggle').addEventListener('click', () => {
    chrome.runtime.openOptionsPage();
  });
  
  document.getElementById('accessiweb-mic').addEventListener('click', handleVoiceInput);
}

let isListening = false;
let speechRecognition = null;

function handleVoiceInput() {
  const micBtn = document.getElementById('accessiweb-mic');
  
  if (isListening) {
    isListening = false;
    micBtn.classList.remove('recording');
    micBtn.textContent = '🎤';
    if (speechRecognition) {
      speechRecognition.stop();
      speechRecognition = null;
    }
    return;
  }
  
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showNotification('Speech recognition not supported in this browser', 'error');
    return;
  }
  
  speechRecognition = new SpeechRecognition();
  speechRecognition.continuous = false;
  speechRecognition.interimResults = false;
  speechRecognition.lang = 'en-US';
  
  speechRecognition.onstart = () => {
    isListening = true;
    micBtn.classList.add('recording');
    micBtn.textContent = '⏹️';
    showNotification('Listening... Speak now', 'success');
  };
  
  speechRecognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    console.log('FixMyScren: Speech recognized:', transcript);
    isListening = false;
    micBtn.classList.remove('recording');
    micBtn.textContent = '🎤';
    processVoiceText(transcript);
  };
  
  speechRecognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    isListening = false;
    micBtn.classList.remove('recording');
    micBtn.textContent = '🎤';
    if (event.error !== 'aborted') {
      showNotification(`Voice error: ${event.error}`, 'error');
    }
  };
  
  speechRecognition.onend = () => {
    isListening = false;
    micBtn.classList.remove('recording');
    micBtn.textContent = '🎤';
  };
  
  try {
    speechRecognition.start();
  } catch (error) {
    console.error('Speech recognition start error:', error);
    showNotification('Could not start voice input', 'error');
  }
}

async function processVoiceText(userText) {
  showLoadingIndicator('Processing your request...');
  
  try {
    const response = await new Promise((resolve, reject) => {
      chrome.runtime.sendMessage({
        action: 'voiceAssistText',
        data: {
          user_text: userText,
          page_context: document.body.innerText.substring(0, 1000)
        }
      }, (resp) => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve(resp);
        }
      });
    });
    
    hideLoadingIndicator();
    
    if (response && response.success) {
      showNotification(`You: ${response.user_text}\n\nAssistant: ${response.ai_response}`, 'success');
      
      if (response.audio_url) {
        stopAllAudio();
        currentAudio = new Audio(response.audio_url);
        currentAudio.play().catch(() => browserSpeak(response.ai_response, 1.0));
      } else if (response.ai_response) {
        browserSpeak(response.ai_response, 1.0);
      }
    } else {
      showNotification(response?.message || 'Voice assistant failed. Please try again.', 'error');
    }
  } catch (error) {
    console.error('Voice processing error:', error);
    hideLoadingIndicator();
    showNotification('Voice processing error. Is the backend running?', 'error');
  }
}

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `accessiweb-notification ${type}`;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 5000);
}

let loadingTimeout = null;

function showLoadingIndicator(message) {
  // Remove any existing loading indicator first
  hideLoadingIndicator();
  
  const loading = document.createElement('div');
  loading.id = 'accessiweb-loading';
  loading.className = 'accessiweb-loading';
  loading.innerHTML = `
    <div class="accessiweb-spinner"></div>
    <span>${message}</span>
  `;
  document.body.appendChild(loading);
  
  // Safety timeout: auto-hide after 2 minutes (backend has 120s timeout)
  loadingTimeout = setTimeout(() => {
    hideLoadingIndicator();
    showNotification('Request timed out. Try text simplification mode for large pages.', 'error');
  }, 120000);
}

function hideLoadingIndicator() {
  // Clear timeout
  if (loadingTimeout) {
    clearTimeout(loadingTimeout);
    loadingTimeout = null;
  }
  
  const loading = document.getElementById('accessiweb-loading');
  if (loading) loading.remove();
}

// Create widget after page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', createFloatingWidget);
} else {
  createFloatingWidget();
}
