const contents = document.getElementById("chapter-contents");
const entries = [...contents.querySelectorAll("a")].map(link => ({
  link,
  title: link.lastChild.textContent.trim(),
  section: document.getElementById(link.hash.slice(1))
}));
const pager = document.querySelector(".chapter-pager");
const narrowReader = matchMedia("(max-width:720px)");
let currentChapter = 0;

function addPageLink(entry, prefix) {
  const link = document.createElement("a");
  link.href = entry.link.hash;
  link.textContent = prefix + entry.title;
  pager.append(link);
}

function selectChapter(scroll = true) {
  if (location.hash === "#contents") {
    contents.open = true;
    document.getElementById("contents").scrollIntoView();
    return;
  }

  const match = entries.findIndex(entry => entry.link.hash === location.hash);
  currentChapter = match < 0 ? 0 : match;
  const current = entries[currentChapter];
  for (const entry of entries) {
    entry.section.hidden = entry !== current;
    if (entry === current) entry.link.setAttribute("aria-current", "location");
    else entry.link.removeAttribute("aria-current");
  }
  document.querySelector(".reading-divider").hidden = true;
  pager.replaceChildren();
  if (currentChapter > 0) addPageLink(entries[currentChapter - 1], "上一篇：");
  if (currentChapter < entries.length - 1 && !current.section.querySelector(".case-next")) {
    addPageLink(entries[currentChapter + 1], "下一篇：");
  }
  pager.hidden = !pager.childElementCount;
  if (narrowReader.matches) contents.open = false;
  if (scroll) current.section.scrollIntoView({block:"start"});
}

selectChapter(false);
if (location.hash && location.hash !== "#contents") requestAnimationFrame(() => selectChapter());
window.addEventListener("hashchange", () => selectChapter());
document.querySelector(".chapter-shortcut").addEventListener("click", () => {
  if (location.hash === "#contents") selectChapter();
});
