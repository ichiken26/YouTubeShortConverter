// URL更新時に実行するリスナー
chrome.webNavigation.onHistoryStateUpdated.addListener(details => {
    // details.urlでURLを監視
    // "/shorts/" が含まれていたら"/watch?v="にリダイレクト
    if (details.url && details.url.includes("/shorts/")) {
      const newUrl = details.url.replace("/shorts/", "/watch?v=");  
      // chrome.tabs.updateでタブのURLを強制的に書き換え
      chrome.tabs.update(details.tabId, {
        url: newUrl
      });
    }
  }, {
    // 監視するURLの条件：ホスト名に "youtube.com" が含まれる場合のみ
    url: [{
      hostContains: "youtube.com"
    }]
  });

  // webNavigation.onHistoryStateUpdatedのみを使用していたが、これはページ内でのナビゲーション（SPAのルーティング）のみを監視する
  // そのため、同じページ内での遷移の履歴のみを監視していた
  // 次はwebNavigation.onBeforeNavigateを使用し、ページ遷移の前にURLを監視する