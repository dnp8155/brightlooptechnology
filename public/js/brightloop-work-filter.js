(function () {
    const section = document.querySelector('.brightloop-work-section');

    if (!section) {
        return;
    }

    const buttons = section.querySelectorAll('[data-work-filter]');
    const cards = section.querySelectorAll('[data-work-category]');

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-work-filter');

            buttons.forEach((item) => item.classList.remove('active'));
            button.classList.add('active');

            cards.forEach((card) => {
                const categories = card.getAttribute('data-work-category') || '';
                const shouldShow = filter === 'all' || categories.split(' ').includes(filter);
                card.classList.toggle('is-hidden', !shouldShow);
            });
        });
    });
})();
