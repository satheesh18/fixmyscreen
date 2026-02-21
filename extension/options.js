// Options page script
let currentSettings = null;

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
      resolve(settings || {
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
      });
    });
  });
}

function updateUI() {
  // Color & Vision
  document.getElementById('colorBlindnessType').value = currentSettings.colorBlindnessType;
  document.getElementById('contrastLevel').value = currentSettings.contrastLevel;
  document.getElementById('darkMode').checked = currentSettings.darkMode;
  
  // Text & Reading
  document.getElementById('dyslexiaMode').checked = currentSettings.dyslexiaMode;
  document.getElementById('dyslexiaFont').value = currentSettings.dyslexiaFont;
  document.getElementById('letterSpacing').value = currentSettings.letterSpacing;
  document.getElementById('letterSpacingValue').textContent = currentSettings.letterSpacing + 'x';
  document.getElementById('lineSpacing').value = currentSettings.lineSpacing;
  document.getElementById('lineSpacingValue').textContent = currentSettings.lineSpacing + 'x';
  document.getElementById('wordSpacing').value = currentSettings.wordSpacing;
  document.getElementById('wordSpacingValue').textContent = currentSettings.wordSpacing + 'x';
  document.getElementById('simplifyText').checked = currentSettings.simplifyText;
  document.getElementById('readingLevel').value = currentSettings.readingLevel;
  document.getElementById('readingLevelValue').textContent = currentSettings.readingLevel;
  document.getElementById('simplificationLevel').value = currentSettings.simplificationLevel;
  
  // Voice
  document.getElementById('voiceEnabled').checked = currentSettings.voiceEnabled;
  document.getElementById('voiceSpeed').value = currentSettings.voiceSpeed;
  document.getElementById('voiceSpeedValue').textContent = currentSettings.voiceSpeed + 'x';
  
  // Motor
  document.getElementById('motorAssist').checked = currentSettings.motorAssist;
  document.getElementById('clickTargetSize').value = currentSettings.clickTargetSize;
  document.getElementById('clickTargetSizeValue').textContent = currentSettings.clickTargetSize + 'x';
}

function attachEventListeners() {
  // Tab switching
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab + '-tab').classList.add('active');
    });
  });
  
  // Range sliders with live update
  const rangeInputs = ['letterSpacing', 'lineSpacing', 'wordSpacing', 'readingLevel', 'voiceSpeed', 'clickTargetSize'];
  rangeInputs.forEach(id => {
    const input = document.getElementById(id);
    const valueSpan = document.getElementById(id + 'Value');
    
    input.addEventListener('input', (e) => {
      const value = e.target.value;
      if (id === 'readingLevel') {
        valueSpan.textContent = value;
      } else {
        valueSpan.textContent = value + 'x';
      }
    });
  });
  
  // Save button
  document.getElementById('saveSettings').addEventListener('click', saveSettings);
  
  // Export/Import
  document.getElementById('exportSettings').addEventListener('click', exportSettings);
  document.getElementById('importSettings').addEventListener('click', () => {
    document.getElementById('importFile').click();
  });
  document.getElementById('importFile').addEventListener('change', importSettings);
  
  // Reset
  document.getElementById('resetSettings').addEventListener('click', resetSettings);
}

function saveSettings() {
  currentSettings.colorBlindnessType = document.getElementById('colorBlindnessType').value;
  currentSettings.contrastLevel = document.getElementById('contrastLevel').value;
  currentSettings.darkMode = document.getElementById('darkMode').checked;
  
  currentSettings.dyslexiaMode = document.getElementById('dyslexiaMode').checked;
  currentSettings.dyslexiaFont = document.getElementById('dyslexiaFont').value;
  currentSettings.letterSpacing = parseFloat(document.getElementById('letterSpacing').value);
  currentSettings.lineSpacing = parseFloat(document.getElementById('lineSpacing').value);
  currentSettings.wordSpacing = parseFloat(document.getElementById('wordSpacing').value);
  currentSettings.simplifyText = document.getElementById('simplifyText').checked;
  currentSettings.readingLevel = parseInt(document.getElementById('readingLevel').value);
  currentSettings.simplificationLevel = document.getElementById('simplificationLevel').value;
  
  currentSettings.voiceEnabled = document.getElementById('voiceEnabled').checked;
  currentSettings.voiceSpeed = parseFloat(document.getElementById('voiceSpeed').value);
  
  currentSettings.motorAssist = document.getElementById('motorAssist').checked;
  currentSettings.clickTargetSize = parseFloat(document.getElementById('clickTargetSize').value);
  
  // Sync enabledFeatures from individual settings - this is critical!
  // content.js checks enabledFeatures, not the individual boolean flags
  if (!currentSettings.enabledFeatures) {
    currentSettings.enabledFeatures = {};
  }
  currentSettings.enabledFeatures.colorTransform = currentSettings.colorBlindnessType !== 'none' || currentSettings.darkMode;
  currentSettings.enabledFeatures.dyslexia = currentSettings.dyslexiaMode;
  currentSettings.enabledFeatures.textSimplify = currentSettings.simplifyText;
  currentSettings.enabledFeatures.voice = currentSettings.voiceEnabled;
  currentSettings.enabledFeatures.motorAssist = currentSettings.motorAssist;
  
  chrome.runtime.sendMessage({
    action: 'saveSettings',
    settings: currentSettings
  }, () => {
    showSaveStatus('Settings saved successfully!');
  });
}

function showSaveStatus(message) {
  const status = document.getElementById('saveStatus');
  status.textContent = message;
  setTimeout(() => {
    status.textContent = '';
  }, 3000);
}

function exportSettings() {
  const dataStr = JSON.stringify(currentSettings, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'accessiweb-settings.json';
  link.click();
  URL.revokeObjectURL(url);
}

function importSettings(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const imported = JSON.parse(event.target.result);
      currentSettings = imported;
      updateUI();
      saveSettings();
      showSaveStatus('Settings imported successfully!');
    } catch (error) {
      alert('Error importing settings: ' + error.message);
    }
  };
  reader.readAsText(file);
}

function resetSettings() {
  if (confirm('Are you sure you want to reset all settings to defaults?')) {
    chrome.runtime.sendMessage({ action: 'getSettings' }, (defaultSettings) => {
      currentSettings = defaultSettings;
      updateUI();
      saveSettings();
      showSaveStatus('Settings reset to defaults!');
    });
  }
}
