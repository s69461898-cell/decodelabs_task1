// ===============================
// ELEMENTS
// ===============================

const body = document.body;

const sidebar = document.getElementById("sidebar");

const menuBtn = document.getElementById("menuBtn");

const overlay = document.getElementById("overlay");

const navLinks = document.querySelectorAll(".nav-link");

const themeBtn = document.getElementById("themeBtn");

const settingsTheme = document.getElementById("settingsTheme");

const actionBtn = document.getElementById("actionBtn");

const modal = document.getElementById("modal");

const closeModal = document.getElementById("closeModal");

const closeBtn = document.getElementById("closeBtn");

// ===============================
// MOBILE SIDEBAR
// ===============================

function openSidebar() {
    sidebar.classList.add("active");
    overlay.classList.add("active");
}

function closeSidebar() {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
}

menuBtn.addEventListener("click", () => {

    if (sidebar.classList.contains("active")) {

        closeSidebar();

    } else {

        openSidebar();

    }

});

overlay.addEventListener("click", closeSidebar);

// ===============================
// ACTIVE NAVIGATION
// ===============================

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => item.classList.remove("active"));

        link.classList.add("active");

        if (window.innerWidth <= 1024) {

            closeSidebar();

        }

    });

});

// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ===============================
// THEME
// ===============================

function enableDark() {

    body.classList.add("dark");

    localStorage.setItem("theme", "dark");

    themeBtn.textContent = "☀";

}

function enableLight() {

    body.classList.remove("dark");

    localStorage.setItem("theme", "light");

    themeBtn.textContent = "🌙";

}

function toggleTheme() {

    if (body.classList.contains("dark")) {

        enableLight();

    } else {

        enableDark();

    }

}

themeBtn.addEventListener("click", toggleTheme);

settingsTheme.addEventListener("click", toggleTheme);

// ===============================
// LOAD SAVED THEME
// ===============================

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    enableDark();

} else {

    enableLight();

}

// ===============================
// MODAL
// ===============================

function openModal() {

    modal.classList.add("active");

}

function hideModal() {

    modal.classList.remove("active");

}

actionBtn.addEventListener("click", openModal);

closeModal.addEventListener("click", hideModal);

closeBtn.addEventListener("click", hideModal);

// ===============================
// ESC CLOSE
// ===============================

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        hideModal();

        closeSidebar();

    }

});

// ===============================
// OUTSIDE CLICK
// ===============================

modal.addEventListener("click", function (e) {

    if (e.target === modal) {

        hideModal();

    }

});

// ===============================
// HEADER SHADOW
// ===============================

const header = document.querySelector(".top-header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {

        header.style.boxShadow = "0 10px 25px rgba(0,0,0,.12)";

    } else {

        header.style.boxShadow = "none";

    }

});

// ===============================
// CARD HOVER EFFECT
// ===============================

const cards = document.querySelectorAll(
    ".card,.project-card,.member-card,.large-card,.small-card"
);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});

// ===============================
// BUTTON RIPPLE EFFECT
// ===============================

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        circle.style.width = diameter + "px";
        circle.style.height = diameter + "px";

        circle.style.position = "absolute";
        circle.style.borderRadius = "50%";
        circle.style.background = "rgba(255,255,255,.35)";
        circle.style.pointerEvents = "none";
        circle.style.transform = "scale(0)";
        circle.style.animation = "ripple .6s linear";

        const rect = this.getBoundingClientRect();

        circle.style.left = e.clientX - rect.left - diameter / 2 + "px";
        circle.style.top = e.clientY - rect.top - diameter / 2 + "px";

        this.style.position = "relative";
        this.style.overflow = "hidden";

        this.appendChild(circle);

        setTimeout(() => {

            circle.remove();

        }, 600);

    });

});

// ===============================
// RIPPLE ANIMATION
// ===============================

const style = document.createElement("style");

style.innerHTML = `
@keyframes ripple{

0%{

transform:scale(0);

opacity:.7;

}

100%{

transform:scale(4);

opacity:0;

}

}
`;

document.head.appendChild(style);

// ===============================
// PAGE LOADED
// ===============================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

// ===============================
// END
// ===============================