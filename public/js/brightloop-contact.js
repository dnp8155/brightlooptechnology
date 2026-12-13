(function () {
    const form = document.querySelector('.brightloop-project-form');

    if (!form) {
        return;
    }

    const message = form.querySelector('textarea[name="message"]');
    const counter = form.querySelector('[data-contact-counter]');

    if (!message || !counter) {
        return;
    }

    const updateCounter = () => {
        counter.textContent = `${message.value.length}/500`;
    };

    message.addEventListener('input', updateCounter);
    updateCounter();

    const successModal = document.querySelector('[data-success-modal]');

    if (!successModal) {
        return;
    }

    const closeModal = () => {
        successModal.classList.remove('is-visible');

        if (window.history && window.history.replaceState) {
            window.history.replaceState({}, document.title, 'contact.php');
        }
    };

    successModal.querySelectorAll('[data-success-close]').forEach((button) => {
        button.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && successModal.classList.contains('is-visible')) {
            closeModal();
        }
    });
})();
