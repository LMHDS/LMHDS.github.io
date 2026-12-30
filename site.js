// Every link has a usable destination even if scripts are disabled.
document.documentElement.classList.add("enhanced");

const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");
const links = [...document.querySelectorAll("#sections a")];
const sections = links.map(link => document.getElementById(link.hash.slice(1)));

function hideMenu() { menu.setAttribute("aria-expanded", "false"); }
menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", String(menu.getAttribute("aria-expanded") !== "true"));
});
document.addEventListener("click", e => {
  if (!nav.contains(e.target) || e.target.closest("a")) hideMenu();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    hideMenu();
    menu.focus();
  }
});

function markSection() {
  let current = 0;
  const bottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  sections.forEach((section, i) => {
    if (bottom || section.getBoundingClientRect().top < nav.offsetHeight + 60) current = i;
  });
  // Multiple anchors can share the final scroll position on a tall screen.
  const target = sections.findIndex(section => "#" + section.id === location.hash);
  if (bottom && target >= 0 && sections[target].getBoundingClientRect().top >= nav.offsetHeight - 1) current = target;
  links.forEach((link, i) => {
    if (i === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("resize", markSection);
window.addEventListener("hashchange", markSection);
window.addEventListener("load", markSection);
markSection();

const dialog = document.getElementById("detail");
const preview = dialog.querySelector(".preview");
const download = dialog.querySelector("#download");
const copy = dialog.querySelector("#copy");
dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => {
  if (e.target === dialog) {
    const box = dialog.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
  }
});

document.querySelectorAll(".paper .figure, .paper .bib").forEach(link => {
  if (!dialog.showModal) return;
  link.setAttribute("aria-haspopup", "dialog");
  link.addEventListener("click", async event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const figure = link.classList.contains("figure");
    const title = link.closest(".paper").querySelector("h3").textContent.split(":")[0];
    let content;
    if (figure) {
      content = link.querySelector("img").cloneNode();
    } else {
      try {
        const response = await fetch(link.href);
        if (!response.ok) throw Error();
        content = document.createElement("pre");
        content.textContent = (await response.text()).trim();
      } catch {
        location.href = link.href;
        return;
      }
    }
    if (dialog.open) return;
    preview.replaceChildren(content);
    dialog.querySelector("h2").textContent = title + (figure ? "" : " · BibTeX");
    dialog.classList.toggle("figure-view", figure);
    download.href = link.href;
    download.textContent = figure ? "Download figure" : "Download BibTeX";
    copy.hidden = figure;
    copy.textContent = "Copy BibTeX";
    dialog.showModal();
    preview.scrollLeft = 0;
    preview.scrollTop = 0;
  });
});
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(preview.textContent);
    copy.textContent = "Copied!";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(preview);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.textContent = "Selected for copying";
  }
});
