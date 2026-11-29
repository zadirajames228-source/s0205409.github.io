/*jslint browser */

(function () {
"use strict";

// Допустимо только натуральное число без ведущих нулей
const QUANTITY_PATTERN = /^[1-9]\d*$/;

function init() {
    const product = document.getElementById("product");
    const quantity = document.getElementById("quantity");
    const button = document.getElementById("calc-button");
    const error = document.getElementById("error");
    const result = document.getElementById("result");

    function showError(message) {
        error.textContent = message;
        quantity.classList.add("invalid");
        result.textContent = "";
    }

    function clearError() {
        error.textContent = "";
        quantity.classList.remove("invalid");
    }

    function calculate() {
        const text = quantity.value.trim();
        let total = 0;

        clearError();

        if (!QUANTITY_PATTERN.test(text)) {
            showError(
                "Введите целое число больше нуля, только цифры."
            );
            return;
        }

        total = Number(product.value) * Number(text);
        result.textContent = "Стоимость заказа: " +
                total.toLocaleString("ru-RU") + " ₽";
    }

    button.addEventListener("click", calculate);
    quantity.addEventListener("input", clearError);
}

document.addEventListener("DOMContentLoaded", init);
}());
