(function () {
    "use strict";

    function findFilterButton(target, root) {
        while (target && target !== root) {
            if (target.tagName && target.tagName.toLowerCase() === "button" && target.getAttribute("data-filter")) {
                return target;
            }

            target = target.parentNode;
        }

        return null;
    }

    function initProjectFilter() {
        var filter = document.querySelector(".bright-project-filter");
        var cards = document.querySelectorAll(".bright-project-card[data-category]");

        if (!filter || !cards.length) {
            return;
        }

        filter.addEventListener("click", function (event) {
            var button = findFilterButton(event.target, filter);

            if (!button) {
                return;
            }

            event.preventDefault();

            var category = button.getAttribute("data-filter");
            var buttons = filter.querySelectorAll("button[data-filter]");

            buttons.forEach(function (item) {
                item.classList.toggle("active", item === button);
            });

            cards.forEach(function (card) {
                var shouldShow = category === "all" || card.getAttribute("data-category") === category;
                card.classList.toggle("is-hidden", !shouldShow);
            });
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initProjectFilter);
    } else {
        initProjectFilter();
    }
})();
