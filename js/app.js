// Renders dynamic sections from PORTFOLIO_DATA (defined in js/data.js)
// and sets up clean image fallbacks without inline HTML event handlers.

function renderList(containerId, items, createCardHtml) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items.map(createCardHtml).join("");
}

function createStatHtml(stat) {
  return `
    <div class="pt-4 md:pt-0">
      <span class="block text-4xl sm:text-5xl font-black text-medical-700 tracking-tight">
        ${stat.value}
      </span>
      <span class="text-sm font-bold text-slate-700 mt-2 block">
        ${stat.label}
      </span>
      <span class="text-xs text-slate-500 mt-0.5 block">
        ${stat.sublabel}
      </span>
    </div>
  `;
}

function createAboutCardHtml(card) {
  return `
    <div class="glass-card rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-medical-100/80 group">
      <div class="w-14 h-14 rounded-2xl bg-medical-50 text-medical-600 flex items-center justify-center mb-6 group-hover:bg-medical-600 group-hover:text-white transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${card.iconPath}" />
        </svg>
      </div>
      <h3 class="text-xl font-bold text-slate-900 mb-3">${card.title}</h3>
      <p class="text-slate-600 text-sm leading-relaxed mb-4">${card.description}</p>
      <span class="inline-block text-xs font-bold text-medical-600 bg-medical-50 px-3 py-1 rounded-full">
        ${card.badge}
      </span>
    </div>
  `;
}

function createAchievementHtml(item) {
  return `
    <div class="flex items-start gap-4 p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10">
      <div class="p-2.5 rounded-lg bg-medical-500/30 text-cyan-300 font-bold text-sm shrink-0">
        ${item.year}
      </div>
      <div>
        <h4 class="font-bold text-white text-base">${item.title}</h4>
        <p class="text-xs text-medical-200 mt-1">${item.description}</p>
      </div>
    </div>
  `;
}

function createVideoCardHtml(video) {
  return `
    <div class="glass-card rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-medical-100 flex flex-col group">
      <div class="p-3 bg-slate-900/5">
        <div class="responsive-video-wrap">
          <iframe
            src="https://www.youtube.com/embed/${video.embedId}"
            title="${video.iframeTitle}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
      <div class="p-6 flex flex-col flex-grow">
        <div class="flex items-center justify-between text-xs text-medical-600 font-bold mb-2">
          <span>${video.category}</span>
          <span>${video.source}</span>
        </div>
        <h3 class="text-lg font-bold text-slate-900 group-hover:text-medical-600 transition-colors mb-2">
          ${video.title}
        </h3>
        <p class="text-slate-600 text-xs sm:text-sm leading-relaxed flex-grow">
          ${video.description}
        </p>
        <div class="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span>جودة عالية HD</span>
          <span class="${video.footerNoteClass}">${video.footerNote}</span>
        </div>
      </div>
    </div>
  `;
}

function setupImageFallbacks() {
  const images = document.querySelectorAll("img[data-fallback]");
  images.forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        img.src = img.dataset.fallback;
      },
      { once: true }
    );
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderList("stats-grid", PORTFOLIO_DATA.stats, createStatHtml);
  renderList("about-grid", PORTFOLIO_DATA.aboutCards, createAboutCardHtml);
  renderList("achievements-list", PORTFOLIO_DATA.achievements, createAchievementHtml);
  renderList("videos-grid", PORTFOLIO_DATA.videos, createVideoCardHtml);
  setupImageFallbacks();
});
