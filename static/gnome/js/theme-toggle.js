(function () {
    var STORAGE_KEY = "gnome-theme";
    var ORDER = ["auto", "light", "dark"];
    var button = document.getElementById("theme-toggle");
    var modeEl = button ? button.querySelector("[data-mode]") : null;
    var media = window.matchMedia("(prefers-color-scheme: dark)");

    function getStored() {
        try {
            var value = localStorage.getItem(STORAGE_KEY);
            return ORDER.indexOf(value) !== -1 ? value : "auto";
        } catch (e) {
            return "auto";
        }
    }

    function apply(mode) {
        var resolved = mode === "auto" ? (media.matches ? "dark" : "light") : mode;
        document.documentElement.setAttribute("data-theme", resolved);
        if (modeEl) modeEl.textContent = mode;
        if (button) {
            var next = ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length];
            button.setAttribute("aria-label", "Theme: " + mode + ". Switch to " + next);
        }
    }

    var mode = getStored();
    apply(mode);

    if (button) {
        button.addEventListener("click", function () {
            mode = ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length];
            try {
                if (mode === "auto") {
                    localStorage.removeItem(STORAGE_KEY);
                } else {
                    localStorage.setItem(STORAGE_KEY, mode);
                }
            } catch (e) {
                /* storage unavailable: keep the in-memory mode */
            }
            apply(mode);
        });
    }

    if (media.addEventListener) {
        media.addEventListener("change", function () {
            if (getStored() === "auto") apply("auto");
        });
    }
})();
