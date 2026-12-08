/* Lokale Galerie: alle Bilder bleiben manuell erreichbar. */
(() => {
    const slides = document.getElementById('restaurant-slides');
    const controls = document.querySelector('.gallery-controls');
    if (!slides || !controls) return;
    const images = Array.from(slides.querySelectorAll('img'));
    if (images.length < 2) return;
    const previous = controls.querySelector('[data-gallery-prev]');
    const next = controls.querySelector('[data-gallery-next]');
    const toggle = controls.querySelector('[data-gallery-toggle]');
    if (!previous || !next || !toggle) return;
    const language = new URLSearchParams(location.search).get('lang');
    const labels = {
        de: ['Vorheriges Bild', 'Nächstes Bild', 'Bildwechsel pausieren', 'Bildwechsel fortsetzen'],
        en: ['Previous image', 'Next image', 'Pause slideshow', 'Resume slideshow'],
        it: ['Immagine precedente', 'Immagine successiva', 'Metti in pausa la presentazione', 'Riprendi la presentazione']
    };
    const l = Object.prototype.hasOwnProperty.call(labels, language) ? labels[language] : labels.de;
    previous.textContent = l[0];
    next.textContent = l[1];
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0;
    let timer = null;
    let paused = motion.matches;
    const show = (i) => {
        index = (i + images.length) % images.length;
        images.forEach((image, n) => { image.hidden = n !== index; });
    };
    const stop = () => {
        if (timer !== null) window.clearInterval(timer);
        timer = null;
    };
    const sync = () => {
        stop();
        toggle.hidden = motion.matches;
        toggle.textContent = paused ? l[3] : l[2];
        if (!paused && !motion.matches && !document.hidden) {
            timer = window.setInterval(() => show(index + 1), 3333);
        }
    };
    const manual = (direction) => {
        paused = true;
        show(index + direction);
        sync();
    };
    previous.addEventListener('click', () => manual(-1));
    next.addEventListener('click', () => manual(1));
    toggle.addEventListener('click', () => {
        if (motion.matches) return;
        paused = !paused;
        sync();
    });
    controls.addEventListener('focusin', (event) => {
        if (event.target !== toggle && !paused) {
            paused = true;
            sync();
        }
    });
    motion.addEventListener('change', () => { paused = true; sync(); });
    document.addEventListener('visibilitychange', sync);
    slides.classList.add('is-controlled');
    show(0);
    controls.hidden = false;
    sync();
})();
