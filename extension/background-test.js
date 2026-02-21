// Simple test background worker
console.log('=== FixMyScren Background Worker Test ===');
console.log('Worker loaded successfully!');

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Message received:', request);
  sendResponse({ success: true, message: 'Worker is alive!' });
  return true;
});

console.log('Message listener registered');
