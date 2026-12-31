// Keyboard shortcut modal trigger stays available (Ctrl+K / Cmd+K); keep button label as "Search".
document.addEventListener("readystatechange", () => {
  if (document.readyState === "interactive") {
    let shortcutKeyElement = document.querySelector("#search-toggle .nav-link");
    if (shortcutKeyElement) {
      let isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
      shortcutKeyElement.parentElement.setAttribute("title", isMac ? "Search (Cmd+K)" : "Search (Ctrl+K)");
    }
  }
});
