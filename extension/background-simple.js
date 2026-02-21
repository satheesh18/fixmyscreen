// Simple background worker
const API_URL = 'http://localhost:8000/api';

console.log('🚀 Background worker started');

// Message handler
chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  console.log('📨 Message:', msg.action);
  
  if (msg.action === 'getSettings') {
    chrome.storage.sync.get(['settings'], (result) => {
      const settings = result.settings || getDefaults();
      console.log('Sending settings:', settings);
      reply(settings);
    });
    return true;
  }
  
  if (msg.action === 'saveSettings') {
    chrome.storage.sync.set({ settings: msg.settings }, () => {
      console.log('Settings saved');
      reply({ success: true });
    });
    return true;
  }
  
  if (msg.action === 'transformPage') {
    console.log('🤖 Calling API...');
    fetch(`${API_URL}/transform-page`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(msg.data)
    })
    .then(r => r.json())
    .then(data => {
      console.log('✅ API response:', data);
      reply(data);
    })
    .catch(err => {
      console.error('❌ API error:', err);
      reply({ success: false, error: err.message });
    });
    return true;
  }
});

function getDefaults() {
  return {
    profile: 'custom',
    enabledFeatures: {
      colorTransform: false,
      dyslexia: false,
      textSimplify: false,
      voice: false,
      motorAssist: false
    },
    readingLevel: 8,
    simplificationLevel: 'medium',
    colorBlindnessType: 'none',
    contrastLevel: 'medium',
    darkMode: false,
    dyslexiaFont: 'OpenDyslexic',
    letterSpacing: 1,
    lineSpacing: 1.5,
    wordSpacing: 1,
    voiceSpeed: 1.0,
    clickTargetSize: 1
  };
}

// Initialize on install
chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed');
  chrome.storage.sync.get(['settings'], (result) => {
    if (!result.settings) {
      chrome.storage.sync.set({ settings: getDefaults() });
    }
  });
});

console.log('✅ Background worker ready');
