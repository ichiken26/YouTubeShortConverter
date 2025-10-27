// Content Script - URL変更前に処理を実行（onBeforeMount的なアプローチ）
(function() {
    'use strict';
    
    // URL変更前処理（VueのonBeforeMount的なタイミング）
    function processUrlBeforeChange(url) {
        if (url && url.includes("/shorts/")) {
            const newUrl = url.replace("/shorts/", "/watch?v=");
            console.log('URL intercepted before change:', url, '->', newUrl);
            return newUrl;
        }
        return url;
    }
    
    // 現在のURLをチェック（初期読み込み時のみ）
    function checkInitialUrl() {
        const currentUrl = window.location.href;
        if (currentUrl.includes("/shorts/")) {
            const newUrl = processUrlBeforeChange(currentUrl);
            if (newUrl !== currentUrl) {
                console.log('Initial URL redirect:', currentUrl, '->', newUrl);
                window.location.replace(newUrl);
            }
        }
    }
    
    // 初期読み込み時のチェック
    checkInitialUrl();
    
    // History APIをオーバーライドしてURL変更前に処理
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;
    
    history.pushState = function(state, title, url) {
        // URL変更前にショート動画URLをチェック
        if (url && url.includes("/shorts/")) {
            const newUrl = url.replace("/shorts/", "/watch?v=");
            console.log('YouTube Shorts Converter - Intercepting pushState:', url, '->', newUrl);
            originalPushState.call(history, state, title, newUrl);
        } else {
            originalPushState.apply(history, arguments);
        }
    };
    
    history.replaceState = function(state, title, url) {
        // URL変更前に処理を実行
        const processedUrl = processUrlBeforeChange(url);
        
        if (processedUrl !== url) {
            // ショート動画URLの場合は、通常動画URLでreplaceStateを実行
            console.log('Intercepting replaceState:', url, '->', processedUrl);
            originalReplaceState.call(history, state, title, processedUrl);
        } else {
            originalReplaceState.apply(history, arguments);
        }
    };
    
    // popstateイベント（ブラウザの戻る/進むボタン）
    window.addEventListener('popstate', () => {
        // ページバック時は何もしない（URL変更前処理で既に処理済み）
        console.log('Popstate event - URL already processed by History API override');
    });
    
    console.log('YouTube Shorts Converter - History API interception active');
    
})();