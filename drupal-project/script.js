/*jslint browser, long */
/*global AbortSignal, FormData, fetch */
(function () {
    "use strict";
    const menu = document.querySelector("#menu");
    const toggle = document.querySelector("#toggle");
    const groups = document.querySelectorAll(".drop");
    const slides = document.querySelectorAll("figure");
    const form = document.querySelector("form");
    const submit = form.querySelector("button");
    const status = form.querySelector("output");
    const failure = "Не удалось отправить заявку. Попробуйте ещё раз.";
    const desktop = window.matchMedia("(min-width: 1000px)");
    let index = 0;

    function expand(group, open) {
        group.classList.toggle("open", open);
        group.querySelector("button").setAttribute("aria-expanded", String(open));
    }

    function closeGroups() {
        groups.forEach(function (group) {
            expand(group, false);
        });
    }

    function showMenu(open) {
        menu.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
        closeGroups();
    }

    toggle.addEventListener("click", function () {
        showMenu(!menu.classList.contains("open"));
    });
    groups.forEach(function (group) {
        group.addEventListener("mouseenter", function () {
            if (desktop.matches) {
                closeGroups();
                expand(group, true);
            }
        });
        group.addEventListener("mouseleave", function () {
            if (desktop.matches) {
                expand(group, false);
            }
        });
        group.querySelector("button").addEventListener("click", function () {
            expand(group, !group.classList.contains("open"));
        });
    });
    document.addEventListener("click", function (event) {
        if (!event.target.closest("nav") || event.target.closest("nav a")) {
            showMenu(false);
        }
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            showMenu(false);
        }
    });
    desktop.addEventListener("change", function () {
        showMenu(false);
    });

    function changeSlide(step) {
        slides[index].hidden = true;
        index = (index + step + slides.length) % slides.length;
        slides[index].hidden = false;
        if (!desktop.matches) {
            document.querySelector(".slider").scrollIntoView();
        }
        document.querySelector("#current").textContent = String(index + 1).padStart(2, "0");
    }

    document.querySelector("#prev").addEventListener("click", function () {
        changeSlide(-1);
    });
    document.querySelector("#next").addEventListener("click", function () {
        changeSlide(1);
    });

    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        if (submit.disabled) {
            return;
        }
        submit.disabled = true;
        status.textContent = "Отправляем заявку…";
        try {
            const response = await fetch(form.action, {
                body: new FormData(form),
                headers: {Accept: "application/json"},
                method: "POST",
                signal: AbortSignal.timeout(20000)
            });
            const result = await response.json();
            if (response.ok && result.status !== "error" && result.code === 200) {
                form.reset();
                status.textContent = "Спасибо! Заявка отправлена.";
            } else {
                status.textContent = failure;
            }
        } catch {
            status.textContent = failure;
        } finally {
            submit.disabled = false;
        }
    });
}());


