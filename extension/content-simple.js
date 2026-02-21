// Simple content script that works
console.log('🚀 FixMyScren loaded!');

let settings = null;

// Get settings on load
chrome.runtime.sendMessage({ action: 'getSettings' }, (response) => {
  settings = response;
  console.log('Settings loaded:', settings);
  checkAndApply();
});

// Listen for settings changes
chrome.storage.onChanged.addListener((changes) => {
  if (changes.settings) {
    settings = changes.settings.newValue;
    console.log('Settings changed:', settings);
    checkAndApply();
  }
});

function checkAndApply() {
  console.log('Checking features...', settings.enabledFeatures);
  
  // Apply CSS-only features immediately
  if (settings.enabledFeatures.dyslexia) {
    applyDyslexia();
  }
  
  if (settings.enabledFeatures.motorAssist) {
    applyMotorAssist();
  }
  
  // Apply AI features
  if (settings.enabledFeatures.textSimplify || settings.enabledFeatures.colorTransform) {
    transformPage();
  }
}

function applyDyslexia() {
  console.log('✨ Applying dyslexia mode');
  let style = document.getElementById('accessiweb-dyslexia');
  if (style) style.remove();
  
  style = document.createElement('style');
  style.id = 'accessiweb-dyslexia';
  style.textContent = `
    * {
      font-family: 'Comic Sans MS', Arial, sans-serif !important;
      letter-spacing: 0.1em !important;
      line-height: 1.8 !important;
    }
  `;
  document.head.appendChild(style);
}

function applyMotorAssist() {
  console.log('✨ Applying motor assist');
  let style = document.getElementById('accessiweb-motor');
  if (style) style.remove();
  
  style = document.createElement('style');
  style.id = 'accessiweb-motor';
  style.textContent = `
    a, button, input {
      min-width: 44px !important;
      min-height: 44px !important;
      padding: 12px !important;
    }
    *:focus {
      outline: 3px solid #2196F3 !important;
      outline-offset: 2px !important;
    }
  `;
  document.head.appendChild(style);
}

function transformPage() {
  console.log('🤖 Transforming page with AI...');
  
  // Only get main content paragraphs, not entire page
  const mainContent = document.querySelector('main, article, [role="main"], #content, .content');
  const target = mainContent || document.body;
  
  // Get only paragraphs to simplify
  const paragraphs = Array.from(target.querySelectorAll('p'))
    .slice(0, 10) // Only first 10 paragraphs
    .map(p => p.outerHTML)
    .join('\n');
  
  console.log('Sending paragraphs to API...');
  
  chrome.runtime.sendMessage({
    action: 'transformPage',
    data: {
      html_content: paragraphs,
      preferences: settings
    }
  }, (response) => {
    console.log('Got response:', response);
    
    if (response && response.success && response.html) {
      console.log('✅ Paragraphs transformed!');
      
      // Replace each paragraph with simplified version
      const parser = new DOMParser();
      const doc = parser.parseFromString(response.html, 'text/html');
      const simplifiedPs = doc.querySelectorAll('p');
      const originalPs = target.querySelectorAll('p');
      
      simplifiedPs.forEach((simplified, i) => {
        if (originalPs[i]) {
          originalPs[i].innerHTML = simplified.innerHTML;
          originalPs[i].style.backgroundColor = '#ffffcc'; // Highlight changed text
        }
      });
      
      console.log(`✅ Transformed ${simplifiedPs.length} paragraphs!`);
      
      // Reapply CSS features
      if (settings.enabledFeatures.dyslexia) applyDyslexia();
      if (settings.enabledFeatures.motorAssist) applyMotorAssist();
    } else {
      console.error('❌ Transform failed:', response);
    }
  });
}

// Add floating button
const btn = document.createElement('button');
btn.textContent = '♿';
btn.style.cssText = 'position:fixed;bottom:20px;right:20px;width:56px;height:56px;border-radius:50%;background:#2196F3;color:white;border:none;font-size:28px;cursor:pointer;z-index:999999;box-shadow:0 4px 12px rgba(0,0,0,0.3)';
btn.onclick = () => chrome.runtime.openOptionsPage();
document.body.appendChild(btn);

console.log('✅ FixMyScren ready!');
