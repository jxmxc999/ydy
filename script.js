"use strict";

const bookmarkButton = document.querySelector("#bookmark-button");
const bookmarkShortcut = document.querySelector("#bookmark-shortcut");
const bookmarkHelp = document.querySelector("#bookmark-help");
const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

bookmarkShortcut.textContent = isMobile ? "建议" : isApple ? "⌘D" : "Ctrl+D";

bookmarkButton.addEventListener("click", () => {
  bookmarkHelp.textContent = isMobile
    ? "请打开浏览器菜单，选择“添加书签”或“收藏”。iPhone 的 Safari 可点击分享按钮，再选择“添加书签”。"
    : `请按 ${isApple ? "⌘D（Command+D）" : "Ctrl+D"}，然后在浏览器弹出的窗口中保存本页。`;
  bookmarkHelp.hidden = false;
});
