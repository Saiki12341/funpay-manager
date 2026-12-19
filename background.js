chrome.action.onClicked.addListener(async (tab) => {
  if (tab.id) {
    try {
      await chrome.tabs.sendMessage(tab.id, { type: 'fm23-open' });
      return;
    } catch {
      // The current tab has no FunPay content script.
    }
  }
  await chrome.tabs.create({ url: 'https://funpay.com/#fpm-manager' });
});
