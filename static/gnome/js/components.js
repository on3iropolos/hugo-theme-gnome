(function () {
    var roots = document.querySelectorAll("[data-tabs]");
    roots.forEach(function (root) {
        var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
        var panels = Array.prototype.slice.call(root.querySelectorAll("[data-tab-panel]"));
        if (!tabs.length) return;

        root.classList.add("tabs-ready");

        function activate(name, focus) {
            tabs.forEach(function (tab) {
                var on = tab.getAttribute("data-tab") === name;
                tab.setAttribute("aria-selected", on ? "true" : "false");
                tab.tabIndex = on ? 0 : -1;
                if (on && focus) tab.focus();
            });
            panels.forEach(function (panel) {
                panel.classList.toggle("is-active", panel.getAttribute("data-tab-panel") === name);
            });
        }

        tabs.forEach(function (tab, index) {
            tab.addEventListener("click", function () {
                activate(tab.getAttribute("data-tab"), false);
            });
            tab.addEventListener("keydown", function (event) {
                var next = index;
                if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
                else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = tabs.length - 1;
                else return;
                event.preventDefault();
                activate(tabs[next].getAttribute("data-tab"), true);
            });
        });
    });

    document.querySelectorAll("[data-copy-target]").forEach(function (button) {
        button.addEventListener("click", function () {
            var target = document.querySelector(button.getAttribute("data-copy-target"));
            if (!target) return;
            var text = target.textContent.trim();
            var idle = button.getAttribute("data-copy-idle") || "copy";
            var done = button.getAttribute("data-copy-done") || "copied";

            function markCopied() {
                button.textContent = done;
                button.classList.add("is-copied");
                window.clearTimeout(button._copyTimer);
                button._copyTimer = window.setTimeout(function () {
                    button.textContent = idle;
                    button.classList.remove("is-copied");
                }, 1600);
            }

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(markCopied, function () {
                    fallbackCopy(text);
                    markCopied();
                });
            } else {
                fallbackCopy(text);
                markCopied();
            }
        });
    });

    function fallbackCopy(text) {
        var area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try {
            document.execCommand("copy");
        } catch (error) {
            /* nothing else to do */
        }
        document.body.removeChild(area);
    }
})();
