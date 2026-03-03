/**
 * main.js — BoardSafeX Slide Controller
 * Dynamically loads each slide module and manages transitions.
 */

const TOTAL_SLIDES = 9;

const slideModules = [
    () => import('./slides/slide01/slide01.js'),
    () => import('./slides/slide02/slide02.js'),
    () => import('./slides/slide03/slide03.js'),
    () => import('./slides/slide04/slide04.js'),
    () => import('./slides/slide05/slide05.js'),
    () => import('./slides/slide06/slide06.js'),
    () => import('./slides/slide07/slide07.js'),
    () => import('./slides/slide08/slide08.js'),
    () => import('./slides/slide09/slide09.js'),
];

// Cache of loaded module objects
const moduleCache = new Array(TOTAL_SLIDES).fill(null);
// Cache of injected <link> elements for slide CSS
const cssCache = new Array(TOTAL_SLIDES).fill(null);
// Container elements per slide index
const containers = new Array(TOTAL_SLIDES).fill(null);

let currentIndex = 0;
let isAnimating = false;

const viewport = document.getElementById('slide-viewport');
const counter = document.getElementById('slide-counter');
const progressBar = document.getElementById('progress-bar');
const dotsWrapper = document.getElementById('slide-dots');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

/* --- Dot indicators --- */
const dots = [];
for (let i = 0; i < TOTAL_SLIDES; i++) {
    const btn = document.createElement('button');
    btn.className = 'dot';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-label', `슬라이드 ${i + 1}`);
    btn.dataset.index = i;
    btn.addEventListener('click', () => goTo(i));
    dotsWrapper.appendChild(btn);
    dots.push(btn);
}

/* --- CSS injector --- */
function injectCSS(index, cssPath) {
    if (cssCache[index]) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cssPath;
    document.head.appendChild(link);
    cssCache[index] = link;
}

/* --- Load & mount a slide --- */
async function loadSlide(index) {
    if (containers[index]) return; // already mounted

    const div = document.createElement('div');
    div.className = 'slide';
    div.id = `slide-${String(index + 1).padStart(2, '0')}`;
    viewport.appendChild(div);
    containers[index] = div;

    const mod = await slideModules[index]();
    moduleCache[index] = mod.default;

    if (mod.default.cssPath) {
        injectCSS(index, mod.default.cssPath);
    }

    mod.default.render(div);
}

/* --- Update UI chrome --- */
function updateChrome(index) {
    counter.textContent = `${index + 1} / ${TOTAL_SLIDES}`;
    const pct = ((index + 1) / TOTAL_SLIDES) * 100;
    progressBar.style.width = `${pct}%`;
    btnPrev.disabled = (index === 0);
    btnNext.disabled = (index === TOTAL_SLIDES - 1);
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
}

/* --- Navigate to slide --- */
async function goTo(targetIndex, direction = 'next') {
    if (isAnimating || targetIndex === currentIndex) return;
    if (targetIndex < 0 || targetIndex >= TOTAL_SLIDES) return;
    isAnimating = true;

    // Pre-load adjacent slides
    const preloads = [targetIndex, targetIndex + 1, targetIndex - 1]
        .filter(i => i >= 0 && i < TOTAL_SLIDES);
    await Promise.all(preloads.map(loadSlide));

    const prevEl = containers[currentIndex];
    const nextEl = containers[targetIndex];

    // Exit current
    prevEl.classList.remove('active');
    prevEl.classList.add(direction === 'next' ? 'exit-left' : 'exit-right');

    // Enter next
    nextEl.style.transform = `translateX(${direction === 'next' ? '60px' : '-60px'})`;
    nextEl.style.opacity = '0';
    nextEl.classList.add('active');

    // Trigger transition
    requestAnimationFrame(() => {
        nextEl.style.transform = '';
        nextEl.style.opacity = '';
    });

    currentIndex = targetIndex;
    updateChrome(currentIndex);

    // Clean up after transition
    setTimeout(() => {
        prevEl.classList.remove('exit-left', 'exit-right');
        isAnimating = false;
    }, 520);
}

/* --- Keyboard navigation --- */
document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        goTo(currentIndex + 1, 'next');
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goTo(currentIndex - 1, 'prev');
    }
});

/* --- Button navigation --- */
btnPrev.addEventListener('click', () => goTo(currentIndex - 1, 'prev'));
btnNext.addEventListener('click', () => goTo(currentIndex + 1, 'next'));

/* --- Touch/swipe navigation --- */
let touchStartX = 0;
document.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 48) {
        dx < 0 ? goTo(currentIndex + 1, 'next') : goTo(currentIndex - 1, 'prev');
    }
});

/* --- Init: load first slide --- */
(async () => {
    await loadSlide(0);
    containers[0].classList.add('active');
    updateChrome(0);
    // Pre-load slide 2 in background
    loadSlide(1);
})();
