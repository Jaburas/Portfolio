const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuButton.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
    });
});

// Projects: show only the picture, name and tech until clicked
document.querySelectorAll(".project").forEach(function (card) {
    const button = card.querySelector(".project-toggle");
    const details = card.querySelector(".project-details");

    function toggle() {
        const open = details.hidden;
        details.hidden = !open;
        button.setAttribute("aria-expanded", open);
        button.textContent = open ? "Hide details" : "Show details";
    }

    card.addEventListener("click", function (event) {
        if (event.target.closest("a")) return; // let links work normally
        toggle();
    });
});
