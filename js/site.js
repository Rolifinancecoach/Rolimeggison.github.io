{
  // Social links: edit these three addresses in one place and every page updates.
  // A link left empty ("") is hidden.
  const SOCIAL = {
    linkedin: "https://www.linkedin.com/in/rolim-cbap-psm",
    instagram: "https://www.instagram.com/therolimegs_/",
    facebook: "https://www.facebook.com/roli.meggison"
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
