(function () {
    var base = "https://kenni95.github.io/ascend-headers/";
    var mount = document.getElementById("siteHeader");
    if (!mount) return;

    function currentPage() {
        var page = (location.pathname.split("/").pop() || "home.html").toLowerCase();
        return page || "home.html";
    }

    function bindMenu() {
        var subbar = document.querySelector(".subbar");
        var toggle = document.querySelector(".nav-toggle");
        if (!subbar || !toggle) return;

        function setOpen(open) {
            subbar.classList.toggle("is-open", open);
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        }

        toggle.addEventListener("click", function () {
            setOpen(!subbar.classList.contains("is-open"));
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") setOpen(false);
        });

        document.addEventListener("click", function (event) {
            if (!subbar.contains(event.target)) setOpen(false);
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 1199) setOpen(false);
        });
    }

    function markActive() {
        var page = currentPage();
        document.querySelectorAll("#mainNav a").forEach(function (link) {
            var href = (link.getAttribute("href") || "").toLowerCase();
            link.classList.toggle("active", href === page);
        });
    }

    fetch(base + "site-header.html")
        .then(function (response) {
            if (!response.ok) throw new Error("Header request failed");
            return response.text();
        })
        .then(function (html) {
            mount.outerHTML = html;
            markActive();
            bindMenu();
        })
        .catch(function (error) {
            console.error(error);
        });
})();
