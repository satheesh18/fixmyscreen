// Popup script
let currentSettings = null;

// Load settings on popup open
document.addEventListener('DOMContentLoaded', async () => {
  currentSettings = await getSettings();
  updateUI();
  attachEventListeners();
});

async function getSettings() {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage({ action: 'getSettings' }, (settings) => {
      if (chrome.runtime.lastError) {
        console.error('Error getting settings:', chrome.runtime.lastError);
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

function updateUI() {
  // Update profile selector
  document.getElementById('profile').value = currentSettings.profile;
  
  // Update feature toggles
  document.getElementById('colorTransform').checked = currentSettings.enabledFeatures.colorTransform;
  document.getElementById('dyslexia').checked = currentSettings.enabledFeatures.dyslexia;
  document.getElementById('textSimplify').checked = currentSettings.enabledFeatures.textSimplify;
  document.getElementById('voice').checked = currentSettings.enabledFeatures.voice;
  document.getElementById('motorAssist').checked = currentSettings.enabledFeatures.motorAssist;
}

function attachEventListeners() {
  // Profile selector
  document.getElementById('profile').addEventListener('change', (e) => {
    applyProfile(e.target.value);
  });
  
  // Feature toggles
  document.getElementById('colorTransform').addEventListener('change', (e) => {
    currentSettings.enabledFeatures.colorTransform = e.target.checked;
    if (e.target.checked && currentSettings.colorBlindnessType === 'none') {
      currentSettings.colorBlindnessType = 'deuteranopia';
      currentSettings.contrastLevel = 'high';
    }
    saveSettings();
    sendToContentScript(e.target.checked ? 'applyColorTransform' : 'removeColorTransform');
  });
  
  document.getElementById('dyslexia').addEventListener('change', (e) => {
    currentSettings.enabledFeatures.dyslexia = e.target.checked;
    saveSettings();
  });
  
  document.getElementById('textSimplify').addEventListener('change', (e) => {
    currentSettings.enabledFeatures.textSimplify = e.target.checked;
    saveSettings();
  });
  
  document.getElementById('voice').addEventListener('change', (e) => {
    currentSettings.enabledFeatures.voice = e.target.checked;
    saveSettings();
  });
  
  document.getElementById('motorAssist').addEventListener('change', (e) => {
    currentSettings.enabledFeatures.motorAssist = e.target.checked;
    saveSettings();
  });
  
  // Settings buttons
  document.querySelectorAll('.settings-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      chrome.runtime.openOptionsPage();
    });
  });
  
  // Quick actions
  document.getElementById('readPage').addEventListener('click', () => {
    const readBtn = document.getElementById('readPage');
    const stopBtn = document.getElementById('stopReading');
    readBtn.style.display = 'none';
    stopBtn.style.display = '';
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs[0]) {
        readBtn.style.display = '';
        stopBtn.style.display = 'none';
        return;
      }
      chrome.tabs.sendMessage(tabs[0].id, { action: 'readPage' }, (response) => {
        if (chrome.runtime.lastError) {
          console.error('Read page error:', chrome.runtime.lastError);
          readBtn.style.display = '';
          stopBtn.style.display = 'none';
        }
      });
    });
  });
  
  document.getElementById('stopReading').addEventListener('click', () => {
    const readBtn = document.getElementById('readPage');
    const stopBtn = document.getElementById('stopReading');
    readBtn.style.display = '';
    stopBtn.style.display = 'none';
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'stopReading' });
      }
    });
  });
  
  document.getElementById('simplifyNow').addEventListener('click', () => {
    const btn = document.getElementById('simplifyNow');
    btn.textContent = '📝 Working...';
    btn.disabled = true;
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs[0]) {
        btn.textContent = '📝 Simplify Now';
        btn.disabled = false;
        return;
      }
      chrome.tabs.sendMessage(tabs[0].id, { action: 'simplifyNow' }, (response) => {
        btn.textContent = '📝 Simplify Now';
        btn.disabled = false;
        if (chrome.runtime.lastError) {
          console.error('Simplify error:', chrome.runtime.lastError);
        }
      });
    });
  });
  
  // Footer buttons
  document.getElementById('openOptions').addEventListener('click', () => {
    chrome.runtime.openOptionsPage();
  });
  
  document.getElementById('resetPage').addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.reload(tabs[0].id);
    });
  });
}

function applyProfile(profile) {
  currentSettings.profile = profile;
  
  // Reset all features
  Object.keys(currentSettings.enabledFeatures).forEach(key => {
    currentSettings.enabledFeatures[key] = false;
  });
  
  // Apply profile-specific settings
  switch (profile) {
    case 'colorblind':
      currentSettings.enabledFeatures.colorTransform = true;
      currentSettings.colorBlindnessType = 'deuteranopia';
      currentSettings.contrastLevel = 'high';
      break;
      
    case 'dyslexia':
      currentSettings.enabledFeatures.dyslexia = true;
      currentSettings.enabledFeatures.textSimplify = true;
      currentSettings.dyslexiaMode = true;
      currentSettings.simplificationLevel = 'medium';
      break;
      
    case 'low-vision':
      currentSettings.enabledFeatures.colorTransform = true;
      currentSettings.enabledFeatures.voice = true;
      currentSettings.contrastLevel = 'high';
      currentSettings.darkMode = false;
      break;
      
    case 'cognitive':
      currentSettings.enabledFeatures.textSimplify = true;
      currentSettings.enabledFeatures.voice = true;
      currentSettings.simplificationLevel = 'heavy';
      currentSettings.readingLevel = 5;
      break;
      
    case 'motor':
      currentSettings.enabledFeatures.motorAssist = true;
      currentSettings.enabledFeatures.voice = true;
      currentSettings.clickTargetSize = 1.5;
      break;
  }
  
  saveSettings();
  updateUI();
}

function saveSettings() {
  chrome.runtime.sendMessage({
    action: 'saveSettings',
    settings: currentSettings
  }, () => {
    // Settings saved, content script will auto-update via storage.onChanged
  });
}

function sendToContentScript(action) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { action: action }, () => {
        if (chrome.runtime.lastError) {
          console.error('sendToContentScript error:', chrome.runtime.lastError);
        }
      });
    }
  });
}
