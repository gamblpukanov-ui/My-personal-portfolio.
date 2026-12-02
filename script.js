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