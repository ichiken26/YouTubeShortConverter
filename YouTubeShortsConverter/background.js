// Background Script - 新しいタブでのナビゲーションを監視
chrome.webNavigation.onBeforeNavigate.addListener(details => {
    try {
        if (details.url && details.url.includes("/shorts/")) {
            const newUrl = details.url.replace("/shorts/", "/watch?v=");
            chrome.tabs.update(details.tabId, {
                url: newUrl
            });
        }
    } catch (error) {
        console.error('YouTube Shorts Converter - onBeforeNavigate error:', error);
    }
}, {
    url: [{
        hostContains: "youtube.com"
    }]
});

// フォールバック用
chrome.webNavigation.onCommitted.addListener(details => {
    try {
        if (details.url && details.url.includes("/shorts/")) {
            const newUrl = details.url.replace("/shorts/", "/watch?v=");
            chrome.tabs.update(details.tabId, {
                url: newUrl
            });
        }
    } catch (error) {
        console.error('YouTube Shorts Converter - onCommitted error:', error);
    }
}, {
    url: [{
        hostContains: "youtube.com"
    }]
});


// URL更新時に実行するリスナー（SPA内でのナビゲーション）
chrome.webNavigation.onHistoryStateUpdated.addListener(details => {
    if (details.url && details.url.includes("/shorts/")) {
      const newUrl = details.url.replace("/shorts/", "/watch?v=");
      chrome.tabs.update(details.tabId, {
        url: newUrl
      });
    }
  }, {
    url: [{
      hostContains: "youtube.com"
    }]
  });