// Background service worker for FixMyScren
const API_BASE_URL = 'http://localhost:8000/api';

console.log('FixMyScren background worker started');

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Received message:', request.action);
  
  if (request.action === 'transformPage') {
    handleTransformPage(request.data)
      .then(sendResponse)
      .catch(error => {
        console.error('Transform page error:', error);
        sendResponse({ error: error.message });
      });
    return true;
  }
  
  if (request.action === 'transformColors') {
    handleColorTransform(request.data)
      .then(sendResponse)
      .catch(error => {
        console.error('Color transform error:', error);
        sendResponse({ error: error.message });
      });
    return true;
  }
  
  if (request.action === 'simplifyText') {
    handleTextSimplify(request.data)
      .then(sendResponse)
      .catch(error => {
        console.error('Text simplify error:', error);
        sendResponse({ error: error.message });
      });
    return true;
  }
  
  if (request.action === 'textToSpeech') {
    handleTextToSpeech(request.data)
      .then(sendResponse)
      .catch(error => {
        console.error('TTS error:', error);
        sendResponse({ error: error.message });
      });
    return true;
  }
  
  if (request.action === 'sendTrace') {
    handleSendTrace(request.data)
      .then(sendResponse)
      .catch(error => {
        console.error('Trace error:', error);
        sendResponse({ error: error.message });
      });
    return true;
  }
  
  if (request.action === 'voiceAssist') {
    handleVoiceAssist(request.data)
      .then(sendResponse)
      .catch(error => {
        console.error('Voice assist error:', error);
        sendResponse({ error: error.message });
      });
    return true;
  }
  
  if (request.action === 'voiceAssistText') {
    handleVoiceAssistText(request.data)
      .then(sendResponse)
      .catch(error => {
        console.error('Voice assist text error:', error);
        sendResponse({ success: false, error: error.message });
      });
    return true;
  }
  
  if (request.action === 'getSettings') {
    chrome.storage.sync.get(['settings'], (result) => {
      const settings = result.settings || getDefaultSettings();
      console.log('Returning settings:', settings);
      sendResponse(settings);
    });
    return true;
  }
  
  if (request.action === 'saveSettings') {
    chrome.storage.sync.set({ settings: request.settings }, () => {
      console.log('Settings saved');
      sendResponse({ success: true });
    });
    return true;
  }
});

async function handleTransformPage(data) {
  console.log('handleTransformPage called with data:', data);
  try {
    console.log('Sending request to:', `${API_BASE_URL}/transform-page`);
    const response = await fetch(`${API_BASE_URL}/transform-page`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Transform API error:', response.status, errorText);
      return { success: false, error: `API error: ${response.status}`, message: errorText };
    }
    
    const result = await response.json();
    console.log('Response data:', result);
    return result;
  } catch (error) {
    console.error('Transform page error:', error);
    return { success: false, error: error.message, message: 'Cannot connect to backend. Is it running on localhost:8000?' };
  }
}

async function handleColorTransform(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/transform-colors`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      return { success: false, error: `API error: ${response.status}` };
    }
    return await response.json();
  } catch (error) {
    console.error('Color transform error:', error);
    return { success: false, error: error.message, message: 'Cannot connect to backend.' };
  }
}

async function handleTextSimplify(data) {
  console.log('handleTextSimplify called with data:', data);
  try {
    console.log(`Fetching: ${API_BASE_URL}/simplify-text`);
    const response = await fetch(`${API_BASE_URL}/simplify-text`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    console.log('Simplify response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Simplify API error:', response.status, errorText);
      return { success: false, error: `API error: ${response.status}`, message: errorText };
    }
    
    const result = await response.json();
    console.log('Simplify result:', result);
    return result;
  } catch (error) {
    console.error('Text simplify error:', error);
    return { success: false, error: error.message, message: 'Cannot connect to backend. Is it running on localhost:8000?' };
  }
}

async function handleTextToSpeech(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/text-to-speech`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      return { success: true, use_browser_tts: true, text: data.text, speed: data.speed };
    }
    return await response.json();
  } catch (error) {
    console.error('TTS error:', error);
    return { success: true, use_browser_tts: true, text: data.text, speed: data.speed };
  }
}

async function handleSendTrace(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/trace`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      return { success: false };
    }
    return await response.json();
  } catch (error) {
    console.error('Trace error (non-critical):', error);
    return { success: false };
  }
}

async function handleVoiceAssist(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/voice-assist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      const errorText = await response.text();
      return { success: false, error: `API error: ${response.status}`, message: errorText };
    }
    return await response.json();
  } catch (error) {
    console.error('Voice assist error:', error);
    return { success: false, error: error.message, message: 'Cannot connect to backend.' };
  }
}

async function handleVoiceAssistText(data) {
  try {
    const response = await fetch(`${API_BASE_URL}/voice-assist-text`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      const errorText = await response.text();
      return { success: false, error: `API error: ${response.status}`, message: errorText };
    }
    return await response.json();
  } catch (error) {
    console.error('Voice assist text error:', error);
    return { success: false, error: error.message, message: 'Cannot connect to backend.' };
  }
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

// Initialize default settings on install
chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed, initializing settings');
  chrome.storage.sync.get(['settings'], (result) => {
    if (!result.settings) {
      const defaults = getDefaultSettings();
      chrome.storage.sync.set({ settings: defaults }, () => {
        console.log('Default settings initialized');
      });
    }
  });
});

console.log('Background worker initialization complete');
