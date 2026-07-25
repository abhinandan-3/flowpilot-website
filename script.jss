// Mobile Navigation

const menuButton =
    document.querySelector(".menu-toggle");

const navigation =
    document.querySelector(".nav");


if (menuButton) {

    menuButton.addEventListener(
        "click",
        function () {

            navigation.classList.toggle("open");

            const isOpen =
                navigation.classList.contains("open");

            menuButton.setAttribute(
                "aria-expanded",
                isOpen
            );

        }
    );

}


// Contact Form

const contactForm =
    document.querySelector("#contact-form");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const status =
                document.querySelector("#form-status");

            status.textContent =
                "Thanks! Your inquiry has been received. We will be in touch soon.";

            contactForm.reset();

        }
    );

}