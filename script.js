// ===== ВАЛИДАЦИЯ ФОРМЫ =====
const form = document.getElementById("orderForm");
const result = document.getElementById("result");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("orderName");
    let email = document.getElementById("orderEmail");
    let count = document.getElementById("orderCount");
    let password = document.getElementById("orderPassword");

    let valid = true;

    // Имя
    if (name.value.length < 2) {
        name.classList.add("error");
        valid = false;
    } else {
        name.classList.remove("error");
        name.classList.add("success");
    }

    // Email
    if (!email.value.includes("@")) {
        email.classList.add("error");
        valid = false;
    } else {
        email.classList.remove("error");
        email.classList.add("success");
    }

    // Количество
    if (count.value <= 0) {
        count.classList.add("error");
        valid = false;
    } else {
        count.classList.remove("error");
        count.classList.add("success");
    }

    // Пароль
    if (password.value.length < 6) {
        password.classList.add("error");
        valid = false;
    } else {
        password.classList.remove("error");
        password.classList.add("success");
    }

    if (valid) {
        result.innerHTML = `
            <p><b>Данные отправлены:</b></p>
            Имя: ${name.value}<br>
            Email: ${email.value}<br>
            Количество: ${count.value}
        `;
    }
});


// ===== ПУНКТ 5 (изменение CSS) =====

// 1. Заголовок меняет цвет при клике
document.getElementById("title").onclick = function() {
    this.style.color = "yellow";
};

// 2. Блоки увеличиваются при наведении
let blocks = document.querySelectorAll(".block");

blocks.forEach(block => {
    block.onmouseenter = function() {
        this.style.transform = "scale(1.1)";
    };
    block.onmouseleave = function() {
        this.style.transform = "scale(1)";
    };
});