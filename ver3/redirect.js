// 新しいタブでのナビゲーションを監視（Ctrl+クリックなど）
chrome.webNavigation.onBeforeNavigate.addListener(details => {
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

// ナビゲーション確定時に実行（フォールバック）
chrome.webNavigation.onCommitted.addListener(details => {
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

// 同ページ内での遷移時に実行するリスナー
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

  // 悪くない。機能としてはこれで完成。
  // だが、一度ページ全体の更新処理を挟んでしまい、その待ち時間が発生してしまう
  // これは気楽に次々見れるショート動画の利点を潰すので設計思想的に美しくない
  // ページ全体の更新を避けるため、Content ScriptとBackground Scriptの両方を使用する