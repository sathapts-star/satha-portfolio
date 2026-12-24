
document.addEventListener("DOMContentLoaded", () => {

    const projects = document.querySelectorAll(".project");

    if (projects.length > 0) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.15
        });

        projects.forEach((project) => {

            project.style.opacity = "0";
            project.style.transform = "translateY(60px)";
            project.style.transition = "opacity 0.8s ease, transform 0.8s ease";

            observer.observe(project);

        });

        const style = document.createElement("style");

        style.textContent = `
            .project.show {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        `;

        document.head.appendChild(style);

    }

});
