const company = "HIDZARU маркетинг";
alert(company);
const clients = 15;

if (clients > 10) {
    alert("HIDZARU активно развивается!");
} else {
    alert("HIDZARU только начинает!");
}
function showMessage() {
    alert("Добро пожаловать в HIDZARU!");
}
function changeColor() {
    document.getElementById("title").style.color = "purple";
}
let count = 0;

function increaseCounter() {
    count = count + 1;

    document.getElementById("counter").textContent = count;
}
function hideTitle() {
    document.getElementById("title").style.display = "none";
}

function showTitle() {
    document.getElementById("title").style.display = "block";
}
function changeText() {
    document.getElementById("title").textContent = "WELCOME!";
}
function checkForm() {
    const name = document.getElementById("name").value;

    if (name.trim() === "") {
        alert("Введите своё имя!");
        return;
    }

    alert("Спасибо, " + name + "! Мы получили заявку.");
}
function resetCounter() {
    count = 0;
    document.getElementById("counter").textContent = count;
}

// HIDZARU MODAL

const modal = document.getElementById("contacts");
const closeModal = document.getElementById("closeModal");

function openModal() {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function hideModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

// Открытие окна по всем ссылкам на контакты
document.querySelectorAll('a[href="#contacts"]').forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        openModal();
    });
});

// Закрытие
closeModal.addEventListener("click", hideModal);

// Нажатие на фон
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        hideModal();
    }
});

// Закрытие клавишей Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        hideModal();
    }
});

// Демонстрация отправки формы
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("successMessage").style.display = "block";
    this.style.display = "none";
});
