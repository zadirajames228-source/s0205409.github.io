/*jslint browser */

(function () {
"use strict";

// Допустимо только натуральное число без ведущих нулей
const QUANTITY_PATTERN = /^[1-9]\d*$/;

// Базовая цена за единицу для каждого типа услуги
const BASE_PRICES = {
    consult: 500,
    design: 1000,
    develop: 2000
};

function init() {
    const form = document.getElementById("calc-form");
    const quantity = document.getElementById("quantity");
    const optionBlock = document.getElementById("option-block");
    const option = document.getElementById("option");
    const extraBlock = document.getElementById("extra-block");
    const extra = document.getElementById("extra");
    const error = document.getElementById("error");
    const result = document.getElementById("result");

    function update() {
        const service = form.elements.service.value;
        const text = quantity.value.trim();
        let unitPrice = BASE_PRICES[service];

        // Второй тип: только селект. Третий тип: только чекбокс.
        optionBlock.hidden = service !== "design";
        extraBlock.hidden = service !== "develop";

        error.textContent = "";
        quantity.classList.remove("invalid");
        result.textContent = "";

        if (text === "") {
            return;
        }

        if (!QUANTITY_PATTERN.test(text)) {
            error.textContent =
                    "Введите целое число больше нуля, только цифры.";
            quantity.classList.add("invalid");
            return;
        }

        if (service === "design") {
            unitPrice += Number(option.value);
        }

        if (service === "develop" && extra.checked) {
            unitPrice += Number(extra.value);
        }

        result.textContent = "Стоимость: " +
                (unitPrice * Number(text)).toLocaleString("ru-RU") +
                " ₽";
    }

    form.addEventListener("input", update);
    form.addEventListener("change", update);
    update();
}

document.addEventListener("DOMContentLoaded", init);
}());
