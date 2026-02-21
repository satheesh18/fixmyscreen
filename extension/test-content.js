// Minimal test content script
console.log('TEST: Content script loaded');

// Test message listener
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('TEST: Received message:', request);
  
  if (request.action === 'test') {
    console.log('TEST: Calling background script...');
    
    chrome.runtime.sendMessage({
      action: 'simplifyText',
      data: {
        text: 'This is a test sentence that should be simplified.',
        reading_level: 5,
        simplification_level: 'medium'
      }
    }, (response) => {
      console.log('TEST: Got response:', response);
      sendResponse({ success: true });
    });
    
    return true;
  }
});

// Auto-test after 2 seconds
setTimeout(() => {
  console.log('TEST: Auto-testing...');
  chrome.runtime.sendMessage({
    action: 'simplifyText',
    data: {
      text: 'This is a complex sentence with difficult terminology that needs simplification.',
      reading_level: 5,
      simplification_level: 'medium'
    }
  }, (response) => {
    console.log('TEST: Auto-test response:', response);
  });
}, 2000);
