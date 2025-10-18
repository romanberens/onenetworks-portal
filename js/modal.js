sudo tee /var/www/lab.onenetworks.pl/html/portal/js/modal.js > /dev/null <<'EOF'
// =============================================================
// OneNetworks Portal — Modal + Reading Progress + Reading Time
// (działa wewnątrz scrollowanego modala)
// Kolory: czerwony → pomarańczowy → żółty → zielony → niebieski
// =============================================================
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("articleModal");
  const modalBox = modal?.querySelector(".overflow-y-auto");
  const openBtn = document.getElementById("articleCard");
  const closeBtns = [document.getElementById("closeModal"), document.getElementById("closeModalBtn")];

  if (!modal || !modalBox || !openBtn) return;

  // 🔹 Otwieranie modala
  openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
    document.body.classList.add("modal-open");
    setupReadingHelpers();
  });

  // 🔹 Zamykanie modala
  function closeModal() {
    modal.classList.add("hidden");
    document.body.classList.remove("modal-open");
    document.getElementById("progressBar")?.remove();
    document.getElementById("articleComplete")?.remove();
    document.getElementById("readingTime")?.remove();
  }
  closeBtns.forEach(btn => btn?.addEventListener("click", closeModal));
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

  // =============================================================
  // 🧠 Funkcje pomocnicze
  // =============================================================
  function setupReadingHelpers() {
    createProgressBar();
    showReadingTime();
  }

  // 🔹 Pasek postępu czytania — teraz reaguje na scroll w modalu
  function createProgressBar() {
    const bar = document.createElement("div");
    bar.id = "progressBar";
    bar.style.cssText = "position:fixed;left:0;top:0;width:3px;height:0;background:red;z-index:999;transition:height 0.1s linear;";
    document.body.appendChild(bar);

    const toast = document.createElement("div");
    toast.id = "articleComplete";
    toast.className = "hidden fixed bottom-4 right-4 bg-blue-600 text-white text-sm px-4 py-2 rounded-md shadow-md";
    toast.textContent = "✅ Artykuł przeczytany w całości!";
    document.body.appendChild(toast);

    // 🔸 monitorujemy scroll kontenera w modalu
    modalBox.addEventListener("scroll", () => {
      const scrollTop = modalBox.scrollTop;
      const scrollHeight = modalBox.scrollHeight - modalBox.clientHeight;
      const progress = (scrollTop / scrollHeight) * 100;

      // 🔵 Kolory: czerwony → pomarańczowy → żółty → zielony → niebieski
      let hue = 0;
      if (progress <= 25) hue = 0 + (30 * progress / 25);
      else if (progress <= 50) hue = 30 + (30 * (progress - 25) / 25);
      else if (progress <= 75) hue = 60 + (60 * (progress - 50) / 25);
      else hue = 120 + (100 * (progress - 75) / 25);

      bar.style.height = progress + "%";
      bar.style.backgroundColor = `hsl(${hue}, 85%, 55%)`;

      if (progress >= 100) {
        toast.classList.remove("hidden");
        setTimeout(() => toast.classList.add("hidden"), 3000);
      }
    });
  }

  // 🔹 Szacowany czas czytania
  function showReadingTime() {
    const content = modal.querySelector(".p-6, .p-10, article")?.innerText || "";
    const words = content.split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    const timeEl = document.createElement("p");
    timeEl.id = "readingTime";
    timeEl.textContent = `📖 Około ${minutes} min czytania`;
    timeEl.className = "text-sm text-slate-500 mb-4";
    const header = modal.querySelector("h1, h2");
    if (header) header.insertAdjacentElement("afterend", timeEl);
  }
});
EOF
