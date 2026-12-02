// ============================================================================
// CONFIGURACAO RAPIDA DO LINK DA AMAZON:
// Assim que o link direto do seu livro estiver no ar (ex: https://www.amazon.com.br/dp/B0...),
// basta colar abaixo entre aspas para atualizar todos os botoes do site de uma vez!
// ============================================================================
const AMAZON_BOOK_URL = "https://www.amazon.com.br/s?k=Y.A.M.A.+Luis+F.+B.+Graminho";

document.addEventListener("DOMContentLoaded", () => {
  // Apply configured Amazon link to all CTAs
  document.querySelectorAll("[data-amazon-link]").forEach((el) => {
    el.setAttribute("href", AMAZON_BOOK_URL);
  });

  const readerShell = document.getElementById("readerShell");
  const readerViewport = document.getElementById("readerViewport");
  const btnExpandReader = document.getElementById("btnExpandReader");
  const btnPaperCream = document.getElementById("btnPaperCream");
  const btnPaperDark = document.getElementById("btnPaperDark");
  const btnFontDec = document.getElementById("btnFontDec");
  const btnFontInc = document.getElementById("btnFontInc");
  const progressBar = document.getElementById("readerProgressBar");

  let fontSizeRem = 1.16;

  if (btnExpandReader && readerViewport) {
    btnExpandReader.addEventListener("click", () => {
      readerViewport.classList.remove("collapsed");
      updateReadingProgress();
    });
  }

  if (btnPaperCream && btnPaperDark && readerShell) {
    btnPaperCream.addEventListener("click", () => {
      readerShell.setAttribute("data-paper", "cream");
      btnPaperCream.classList.add("active");
      btnPaperDark.classList.remove("active");
    });

    btnPaperDark.addEventListener("click", () => {
      readerShell.setAttribute("data-paper", "dark");
      btnPaperDark.classList.add("active");
      btnPaperCream.classList.remove("active");
    });
  }

  function applyFontSize() {
    document.documentElement.style.setProperty("--reader-font-size", fontSizeRem.toFixed(2) + "rem");
  }

  if (btnFontDec) {
    btnFontDec.addEventListener("click", () => {
      fontSizeRem = Math.max(0.96, fontSizeRem - 0.08);
      applyFontSize();
    });
  }

  if (btnFontInc) {
    btnFontInc.addEventListener("click", () => {
      fontSizeRem = Math.min(1.48, fontSizeRem + 0.08);
      applyFontSize();
    });
  }

  function updateReadingProgress() {
    if (!readerShell || !progressBar) return;
    if (readerViewport && readerViewport.classList.contains("collapsed")) {
      progressBar.style.width = "14%";
      return;
    }
    const rect = readerShell.getBoundingClientRect();
    const totalScrollable = rect.height - window.innerHeight * 0.6;
    if (totalScrollable <= 0) {
      progressBar.style.width = "100%";
      return;
    }
    const scrolled = Math.min(Math.max(-rect.top + window.innerHeight * 0.3, 0), totalScrollable);
    const pct = Math.round((scrolled / totalScrollable) * 100);
    progressBar.style.width = Math.max(8, Math.min(100, pct)) + "%";
  }

  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress);
  updateReadingProgress();
});
