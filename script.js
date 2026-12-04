
// ========================================
// HIDZARU — ОСНОВНЫЕ ФУНКЦИИ
// ========================================

function changeColor() {
    const title = document.getElementById("title");
    if (title) title.style.color = "purple";
}

let count = 0;

function increaseCounter() {
    count++;
    const counter = document.getElementById("counter");
    if (counter) counter.textContent = count;
}

function hideTitle() {
    const title = document.getElementById("title");
    if (title) title.style.display = "none";
}

function showTitle() {
    const title = document.getElementById("title");
    if (title) title.style.display = "block";
}

function changeText() {
    const title = document.getElementById("title");
    if (title) title.textContent = "WELCOME!";
}

function checkForm() {
    const name = document.getElementById("name");
    if (!name) return;

    if (name.value.trim() === "") {
        alert("Введите своё имя!");
        return;
    }

    alert("Спасибо, " + name.value + "! Мы получили заявку.");
}

function resetCounter() {
    count = 0;
    const counter = document.getElementById("counter");
    if (counter) counter.textContent = count;
}


// ========================================
// HIDZARU — МОДАЛЬНОЕ ОКНО
// ========================================

const modal = document.getElementById("contacts");
const closeModal = document.getElementById("closeModal");

function openModal() {
    if (!modal) return;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function hideModal() {
    if (!modal) return;

    modal.classList.remove("active");
    document.body.style.overflow = "";
}

document.getElementById("openModal")?.addEventListener("click", function(event) {
    event.preventDefault();
    openModal();
});

document.getElementById("openModalMain")?.addEventListener("click", function(event) {
    event.preventDefault();
    openModal();
});

closeModal?.addEventListener("click", hideModal);

modal?.addEventListener("click", function(event) {
    if (event.target === modal) hideModal();
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") hideModal();
});

document.getElementById("contactForm")?.addEventListener("submit", function(event) {
    event.preventDefault();

    const successMessage = document.getElementById("successMessage");

    if (successMessage) successMessage.style.display = "block";

    this.style.display = "none";
});


// ========================================
// HIDZARU — АНИМАЦИИ
// ========================================


    // Элементы для появления
    const animatedElements = document.querySelectorAll(`
        .hero-content,
        .section-heading,
        .service-card,
        .project-card,
        .about-content,
        .contact-container,
        .banner
    `);
console.log("Анимация запущена");
console.log("Найдено элементов:", animatedElements.length);
    animatedElements.forEach(element => {
        element.classList.add("js-reveal");

        // Последовательное появление карточек
        if (
            element.classList.contains("service-card") ||
            element.classList.contains("project-card")
        ) {
            const index = Array.from(element.parentElement.children)
                .filter(child =>
                    child.classList.contains("service-card") ||
                    child.classList.contains("project-card")
                )
                .indexOf(element);

            element.style.transitionDelay = `${index * 0.15}s`;
        }
    });

    // Появление при прокрутке
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.08
        });

        animatedElements.forEach(element => observer.observe(element));
    } else {
        animatedElements.forEach(element => {
            element.classList.add("is-visible");
        });
    }

    // Появление страницы
    document.body.classList.add("page-enter");

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            document.body.classList.add("page-ready");
        });
    });

   // Переход между страницами
document.querySelectorAll('a[href]').forEach(link => {
    link.addEventListener("click", function(event) {

        const href = this.getAttribute("href");

        // Пропускаем якоря, пустые ссылки и модальные окна
        if (
            !href ||
            href.startsWith("#") ||
            this.hasAttribute("download") ||
            this.target === "_blank"
        ) return;

        const url = new URL(href, location.href);

        if (
            url.origin !== location.origin ||
            url.pathname === location.pathname ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            event.button !== 0
        ) return;

      document.body.classList.add("page-leaving");

setTimeout(() => {
    location.href = url.href;
}, 350);

    });
});