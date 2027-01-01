// README・Issue・PR・コメントなど、GitHub が Markdown から作った本文
const BODY_SELECTOR = ".markdown-body";

function isWebLink(link) {
  return link.protocol === "https:" || link.protocol === "http:";
}

function isSamePageAnchor(link) {
  return (
    link.hash !== "" &&
    link.origin === location.origin &&
    link.pathname === location.pathname &&
    link.search === location.search
  );
}

function shouldOpenInNewTab(link) {
  if (!isWebLink(link) || isSamePageAnchor(link) || link.hasAttribute("download")) {
    return false;
  }

  const isOtherSite = link.host !== location.host;
  return isOtherSite || link.closest(BODY_SELECTOR) !== null;
}

function openInNewTab(event) {
  const link = event.target instanceof Element && event.target.closest("a[href]");
  if (!(link instanceof HTMLAnchorElement) || !shouldOpenInNewTab(link)) return;

  link.target = "_blank";
  link.relList.add("noopener");

  // GitHub 側の画面遷移の処理に、クリックを横取りさせない
  event.stopImmediatePropagation();
}

// あとから読み込まれたコメントにも効くように、リンクごとではなく window で受ける
window.addEventListener("click", openInNewTab, { capture: true });
