(function () {
    const body = document.body;
    const header = document.querySelector('.header-area.style-2');

    if (!body || !header) {
        return;
    }

    const updateHeaderState = () => {
        body.classList.toggle('brightloop-header-stuck', window.scrollY > 16);
    };

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
})();
