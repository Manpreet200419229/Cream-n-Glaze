// Mobile navigation menu
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

// Product photo galleries
const galleries = {
    cakes: [
        "images/cake1.jpeg",
        "images/cake2.jpeg",
        "images/cake3.jpeg",
        "images/Butterfly.jpeg",
        "images/fruit-cake.jpeg",
        "images/forest1.jpeg",
        "images/forest2.jpeg"
    ],

    cookies: [
        "images/cookies.jpeg",
        "images/cookie-tin.jpeg",
        "images/cookie-scoop.jpeg",
        "images/cookie-pack.jpeg"
    ],

    brownies: [
        "images/brownie-box.jpeg",
        "images/brownie-cake.jpeg",
        "images/brownie-pack.jpeg"
    ],

    chocolates: [
        "images/chocolates.jpeg",
        "images/nut-chocolates.jpeg"
    ]
};

let currentGallery = [];
let currentIndex = 0;

function openGallery(category) {
    currentGallery = galleries[category];
    currentIndex = 0;

    document.getElementById("photoGallery").showModal();
    updateGallery();
}

function updateGallery() {
    document.getElementById("galleryImage").src =
        currentGallery[currentIndex];

    document.getElementById("galleryCounter").textContent =
        (currentIndex + 1) + " / " + currentGallery.length;
}

function nextImage() {
    currentIndex = (currentIndex + 1) % currentGallery.length;
    updateGallery();
}

function previousImage() {
    currentIndex =
        (currentIndex - 1 + currentGallery.length)
        % currentGallery.length;

    updateGallery();
}

function closeGallery() {
    document.getElementById("photoGallery").close();
}

document.addEventListener("keydown", function (event) {
    const gallery = document.getElementById("photoGallery");

    if (gallery && gallery.open) {
        if (event.key === "ArrowRight") nextImage();
        if (event.key === "ArrowLeft") previousImage();
    }
});

// ==============================
// GALLERY PAGE CATEGORY FILTERS
// ==============================

const filterButtons =
    document.querySelectorAll(".filter-button");

const bakeryGalleryItems =
    document.querySelectorAll(".bakery-gallery-item");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        bakeryGalleryItems.forEach(function (item) {

            item.hidden =
                selectedCategory !== "all" &&
                item.dataset.category !== selectedCategory;

        });

    });

});


// ==============================
// CLICKABLE GALLERY PHOTOGRAPHS
// ==============================

const bakeryLightbox =
    document.getElementById("bakeryLightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxCaption =
    document.getElementById("lightboxCaption");

const closeLightboxButton =
    document.getElementById("closeLightbox");

if (bakeryLightbox) {

    bakeryGalleryItems.forEach(function (item) {

        function showPhotograph() {

            const image = item.querySelector("img");

            const caption = item.querySelector("figcaption");

            lightboxImage.src = image.src;

            lightboxImage.alt = image.alt;

            lightboxCaption.textContent =
                caption.textContent;

            bakeryLightbox.showModal();

        }

        item.tabIndex = 0;

        item.setAttribute("role", "button");

        item.setAttribute(
            "aria-label",
            "View " + item.querySelector("img").alt
        );

        item.addEventListener("click", showPhotograph);

        item.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                showPhotograph();

            }

        });

    });

    closeLightboxButton.addEventListener("click", function () {

        bakeryLightbox.close();

    });

    bakeryLightbox.addEventListener("click", function (event) {

        if (event.target === bakeryLightbox) {

            bakeryLightbox.close();

        }

    });

}



// =================================
// WHATSAPP ORDER ENQUIRY FORM
// =================================

const bakeryOrderForm = document.getElementById("bakeryOrderForm");

if (bakeryOrderForm) {

    const deliveryDateInput = document.getElementById("deliveryDate");

    const today = new Date();

    deliveryDateInput.min =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    bakeryOrderForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const firstName = document.getElementById("firstName").value;
        const lastName = document.getElementById("lastName").value;
        const phone = document.getElementById("phone").value;
        const product = document.getElementById("product").value;
        const occasion = document.getElementById("occasion").value;
        const deliveryDate = deliveryDateInput.value;
        const orderMessage = document.getElementById("orderMessage").value;

        const message =
            "Hello Cream & Glaze!\n\n" +
            "I would like to enquire about an order.\n\n" +
            "Name: " + firstName + " " + lastName + "\n" +
            "Phone: " + phone + "\n" +
            "Product: " + product + "\n" +
            "Occasion: " + (occasion || "Not specified") + "\n" +
            "Preferred Delivery Date: " + (deliveryDate || "Not specified") + "\n" +
            "Requirements: " + orderMessage + "\n\n" +
            "Please confirm availability and pricing. Thank you!";

        const whatsappURL =
            "https://wa.me/917827426467?text=" +
            encodeURIComponent(message);

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

    });

}
