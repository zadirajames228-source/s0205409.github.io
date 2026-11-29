/*jslint browser */

(function () {
"use strict";

// Должно совпадать с media query в style.css
const MOBILE_QUERY = "(max-width: 600px)";
const DESKTOP_VISIBLE = 3;
const MOBILE_VISIBLE = 1;

function init() {
    const track = document.getElementById("track");
    const prev = document.getElementById("prev");
    const next = document.getElementById("next");
    const dots = document.getElementById("dots");
    const status = document.getElementById("status");
    const media = window.matchMedia(MOBILE_QUERY);
    const total = track.children.length;
    let dotButtons = [];
    let visible = DESKTOP_VISIBLE;
    let pages = Math.ceil(total / visible);
    let page = 0;

    // Номер первого видимого изображения на странице p.
    // Последняя страница не оставляет пустого места справа.
    function offsetOf(p) {
        return Math.min(p * visible, total - visible);
    }

    function render() {
        const offset = offsetOf(page);

        track.style.transform = "translateX(" +
                (-offset * 100 / visible) + "%)";
        prev.disabled = page === 0;
        next.disabled = page === pages - 1;

        dotButtons.forEach(function (dot, index) {
            if (index === page) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });

        status.textContent = "Страница " + (page + 1) + " из " + pages;
    }

    function goTo(newPage) {
        page = Math.max(0, Math.min(newPage, pages - 1));
        render();
    }

    function buildDots() {
        dots.textContent = "";
        dotButtons = Array.from({length: pages}, function (ignore, index) {
            const item = document.createElement("li");
            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = "dot";
            dot.setAttribute("aria-label", "Страница " + (index + 1));
            dot.addEventListener("click", function () {
                goTo(index);
            });
            item.appendChild(dot);
            dots.appendChild(item);
            return dot;
        });
    }

    // Пересчёт при смене размера экрана (3 изображения или 1)
    function layout() {
        const offset = offsetOf(page);

        visible = (media.matches)
            ? MOBILE_VISIBLE
            : DESKTOP_VISIBLE;
        pages = Math.ceil(total / visible);

        if (offset >= total - visible) {
            page = pages - 1;
        } else {
            page = Math.floor(offset / visible);
        }

        buildDots();
        render();
    }

    prev.addEventListener("click", function () {
        goTo(page - 1);
    });
    next.addEventListener("click", function () {
        goTo(page + 1);
    });
    media.addEventListener("change", layout);

    layout();
}

document.addEventListener("DOMContentLoaded", init);
}());
