/* Klick auf die Bildfläche pausiert den Bildwechsel; erneuter Klick setzt ihn fort. */
(function initGallery(document, window, location) {
    const slides = document.getElementById('restaurant-slides');
    const toggle = document.querySelector('.gallery-toggle');
    if (!slides || !toggle) return;
    const images = Array.from(slides.querySelectorAll('img'));
    if (images.length < 2) return;
    const language = new window.URLSearchParams(location.search).get('lang');
    const labels = {
        de: ['Bildwechsel pausieren', 'Bildwechsel fortsetzen'],
        en: ['Pause slideshow', 'Resume slideshow'],
        it: ['Metti in pausa la presentazione', 'Riprendi la presentazione']
    };
    const l = Object.prototype.hasOwnProperty.call(labels, language) ? labels[language] : labels.de;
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
        toggle.setAttribute('aria-label', paused ? l[1] : l[0]);
        if (!paused && !document.hidden) {
            timer = window.setInterval(() => show(index + 1), 3333);
        }
    };
    toggle.addEventListener('click', () => {
        paused = !paused;
        sync();
    });
    const onMotionChange = () => {
        if (motion.matches) {
            paused = true;
            sync();
        }
    };
    if (motion.addEventListener) motion.addEventListener('change', onMotionChange);
    else if (motion.addListener) motion.addListener(onMotionChange);
    document.addEventListener('visibilitychange', sync);
    slides.classList.add('is-controlled');
    show(0);
    toggle.hidden = false;
    sync();
})(document, window, location);
