// Content Script - ページ更新なしで即座にリダイレクト
(function() {
    'use strict';
    
    // 現在のURLをチェック
    function checkAndRedirect() {
        const currentUrl = window.location.href;
        if (currentUrl.includes("/shorts/")) {
            const newUrl = currentUrl.replace("/shorts/", "/watch?v=");
            // ページ更新なしで即座にリダイレクト
            window.location.replace(newUrl);
        }
    }
    
    // ページ読み込み時に即座に実行
    checkAndRedirect();
    
    // History APIをオーバーライドしてSPA遷移を直接監視
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;
    
    history.pushState = function(state, title, url) {
        originalPushState.apply(history, arguments);
        setTimeout(checkAndRedirect, 0); // 非同期で実行
    };
    
    history.replaceState = function(state, title, url) {
        originalReplaceState.apply(history, arguments);
        setTimeout(checkAndRedirect, 0); // 非同期で実行
    };
    
    // popstateイベント（ブラウザの戻る/進むボタン）
    window.addEventListener('popstate', checkAndRedirect);
    
    // 定期的なURL監視（フォールバック）
    let lastUrl = window.location.href;
    setInterval(() => {
        const currentUrl = window.location.href;
        if (currentUrl !== lastUrl) {
            lastUrl = currentUrl;
            checkAndRedirect();
        }
    }, 100); // 100ms間隔でチェック
    
    // DOMの変更も監視（追加のフォールバック）
    const observer = new MutationObserver(() => {
        checkAndRedirect();
    });
    
    // document.bodyが存在するまで待機
    const waitForBody = () => {
        if (document.body) {
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        } else {
            setTimeout(waitForBody, 10);
        }
    };
    waitForBody();
    
})();

// スピードの大幅な改善ができた
// しかし、ページバックしようとすると、同じURLにリダイレクトされ続ける問題が発生