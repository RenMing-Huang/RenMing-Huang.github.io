const titles = Array.from(document.querySelectorAll('[data-news-title]'));
const mobileQuery = window.matchMedia('(max-width: 600px)');

function syncNewsTitles() {
  titles.forEach((title) => {
    const fullTitle = title.querySelector('.news-title__full');
    const shortTitle = title.querySelector('.news-title__short');

    if (!fullTitle || !shortTitle) return;

    title.classList.remove('is-short');
    const fullTitleWidth = Math.ceil(fullTitle.getBoundingClientRect().width);
    const fullTitleOverflows = fullTitleWidth > title.clientWidth;
    title.classList.toggle('is-short', mobileQuery.matches || fullTitleOverflows);
  });
}

let resizeFrame;
function scheduleSync() {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(syncNewsTitles);
}

syncNewsTitles();
window.addEventListener('resize', scheduleSync, { passive: true });
document.fonts?.ready.then(scheduleSync);
