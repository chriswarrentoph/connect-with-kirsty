document.addEventListener("DOMContentLoaded", function () {
    let lastScrollTop = 0;
    const header = document.querySelector("header");
    const hero = document.querySelector(".hero");

    window.addEventListener("scroll", function () {
        let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

        if (currentScroll > lastScrollTop) {
            header.classList.add("hidden-header");
        } else {
            header.classList.remove("hidden-header");
        }
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;

        if (hero) {
            hero.style.marginTop = header.classList.contains("hidden-header") ? "0" : "80px";
        }
    });

    const fadeElements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.05 }
    );

    fadeElements.forEach((el) => observer.observe(el));
});
