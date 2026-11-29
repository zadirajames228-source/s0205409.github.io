/*jslint browser */

(function () {
    "use strict";

    // Вставьте сюда адрес вашей формы с formcarry.com (Endpoint)
    const FORM_URL = "https://formcarry.com/s/uMa55pVjV4s";
    const FORM_HASH = "#feedback";
    const STORAGE_KEY = "feedbackFormData";
    const TEXT_FIELDS = [
        "fullname",
        "email",
        "phone",
        "organization",
        "message"
    ];

    function init() {
        const openButton = document.getElementById("open-form");
        const closeButton = document.getElementById("close-form");
        const overlay = document.getElementById("overlay");
        const form = document.getElementById("feedback-form");
        const agree = document.getElementById("agree");
        const submitButton = document.getElementById("submit-button");
        const status = document.getElementById("status");

        // ---------- LocalStorage ----------

        function loadSaved() {
            try {
                return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
            } catch (ignore) {
                return {};
            }
        }

        function saveCurrent() {
            const data = {agree: agree.checked};

            TEXT_FIELDS.forEach(function (field) {
                data[field] = form.elements[field].value;
            });

            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            } catch (ignore) {
                return;
            }
        }

        function clearSaved() {
            try {
                localStorage.removeItem(STORAGE_KEY);
            } catch (ignore) {
                return;
            }
        }

        function restore() {
            const saved = loadSaved();

            TEXT_FIELDS.forEach(function (field) {
                form.elements[field].value = saved[field] || "";
            });
            agree.checked = saved.agree === true;
        }

        // ---------- Показ и скрытие формы ----------

        function showForm() {
            overlay.hidden = false;
            document.body.classList.add("locked");
            form.elements.fullname.focus();
        }

        function hideForm() {
            overlay.hidden = true;
            document.body.classList.remove("locked");
            openButton.focus();
        }

        function openForm() {
            status.textContent = "";
            status.className = "status";

            if (location.hash !== FORM_HASH) {
                history.pushState({form: true}, "", FORM_HASH);
            }
            showForm();
        }

        function closeForm() {
            if (history.state && history.state.form) {
                // Вернёмся на шаг назад: адрес изменится, форма закроется
                history.back();
            } else {
                history.replaceState(null, "", location.pathname);
                hideForm();
            }
        }

        // ---------- Отправка ----------

        function onSuccess() {
            form.reset();
            clearSaved();
            status.textContent = "Спасибо! Сообщение отправлено.";
            status.className = "status ok";
            submitButton.disabled = false;
        }

        function onFailure() {
            status.textContent = "Не удалось отправить сообщение. " +
                    "Проверьте соединение и попробуйте ещё раз.";
            status.className = "status fail";
            submitButton.disabled = false;
        }

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            submitButton.disabled = true;
            status.textContent = "Отправляем…";
            status.className = "status";

            fetch(FORM_URL, {
                method: "POST",
                headers: {Accept: "application/json"},
                body: new FormData(form)
            }).then(function (response) {
                if (response.ok) {
                    onSuccess();
                } else {
                    onFailure();
                }
            }, onFailure);
        });

        // ---------- События ----------

        form.addEventListener("input", saveCurrent);
        form.addEventListener("change", saveCurrent);
        openButton.addEventListener("click", openForm);
        closeButton.addEventListener("click", closeForm);

        overlay.addEventListener("click", function (event) {
            if (event.target === overlay) {
                closeForm();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && !overlay.hidden) {
                closeForm();
            }
        });

        // Кнопки Назад и Вперёд в браузере
        window.addEventListener("popstate", function () {
            if (location.hash === FORM_HASH) {
                showForm();
            } else {
                hideForm();
            }
        });

        restore();

        // Страницу открыли по ссылке с хэшем feedback
        if (location.hash === FORM_HASH) {
            showForm();
        }
    }

    document.addEventListener("DOMContentLoaded", init);
}());
