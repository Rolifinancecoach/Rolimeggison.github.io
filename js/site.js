{
  // Social links: edit these three addresses in one place and every page updates.
  // A link left empty ("") is hidden.
  const SOCIAL = {
    linkedin: "",
    instagram: "",
    facebook: ""
  };

  for (const a of document.querySelectorAll("[data-social]")) {
    const url = SOCIAL[a.dataset.social];
    if (url) { a.href = url; a.rel = "noopener"; a.target = "_blank"; }
    else { const box = a.closest("li, .row"); (box || a).hidden = true; }
  }

  for (const el of document.querySelectorAll("[data-year]")) {
    el.textContent = String(new Date().getFullYear());
  }
}
