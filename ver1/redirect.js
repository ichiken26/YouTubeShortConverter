// 現在のURLを取得し、"/shorts/" の部分を "/watch?v=" にreplace
const newUrl = window.location.href.replace("/shorts/", "/watch?v=");

// 置き換えた新しいURLに強制的にリダイレクト
window.location.replace(newUrl);

// トップページからは遷移できたが、その後のショートへの遷移がうまくいかなかった
// YouTubeサイトがSPAであることが原因だった(ページそのものが更新されるわけではなかった)
// 次はリスナーを追加し、URLの変更を監視する