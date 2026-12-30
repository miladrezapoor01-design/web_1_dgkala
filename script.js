





const promotionMessages = [

    "هر روز پیشنهادهای ویژه در دیجی‌کالا",

    "خرید آسان و سریع از دیجی‌کالا",

    "شانس برنده شدن ۳۰ گرم شمش طلا با حداقل ۲ خرید"

];


const promotionElement = document.getElementById(
    "promotion-message"
);


let currentMessageIndex = 0;


function changePromotion() {

    if (!promotionElement) return;

    promotionElement.style.opacity = "0";

    setTimeout(() => {

        currentMessageIndex++;

        if (currentMessageIndex >= promotionMessages.length) {

            currentMessageIndex = 0;

        }

        promotionElement.textContent =
            promotionMessages[currentMessageIndex];

        promotionElement.style.opacity = "1";

    }, 300);

}


setInterval(changePromotion, 3000);


// =========================
// MAIN SLIDER
// =========================

const slides = document.querySelectorAll(".slide");

const dots = document.querySelectorAll(".dot");

const prevButton = document.querySelector(".slider-button.prev");

const nextButton = document.querySelector(".slider-button.next");

let currentSlide = 0;


// SHOW SLIDE

function showSlide(index) {

    slides[currentSlide].classList.remove("active");

    dots[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");

    dots[currentSlide].classList.add("active");

}


// NEXT SLIDE

nextButton.addEventListener("click", function() {

    showSlide(currentSlide + 1);

});


// PREVIOUS SLIDE

prevButton.addEventListener("click", function() {

    showSlide(currentSlide - 1);

});


// DOT CLICK

dots.forEach(function(dot, index) {

    dot.addEventListener("click", function() {

        showSlide(index);

    });

});


// AUTO SLIDER

setInterval(function() {

    showSlide(currentSlide + 1);

}, 5000);


// =========================
// AMAZING OFFERS COUNTDOWN
// =========================

const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

let remainingTime = 60 * 60; // 1 hour

function updateAmazingTimer() {

    if (!hoursElement || !minutesElement || !secondsElement) {
        return;
    }

    const hours = Math.floor(remainingTime / 3600);

    const minutes = Math.floor((remainingTime % 3600) / 60);

    const seconds = remainingTime % 60;

    hoursElement.textContent = String(hours).padStart(2, "0");

    minutesElement.textContent = String(minutes).padStart(2, "0");

    secondsElement.textContent = String(seconds).padStart(2, "0");

    if (remainingTime > 0) {
        remainingTime--;
    } else {
        remainingTime = 60 * 60;
    }

}

updateAmazingTimer();

setInterval(updateAmazingTimer, 1000);




// =================================
// DIGIKALA ADDITIONAL JAVASCRIPT
// =================================


// PRODUCT CAROUSEL

document.querySelectorAll(".dk-carousel-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const targetId = button.dataset.target;

        const carousel = document.getElementById(targetId);

        if (!carousel) return;

        const isPrevious = button.classList.contains("dk-prev");

        carousel.scrollBy({
            left: isPrevious ? 500 : -500,
            behavior: "smooth"
        });

    });

});


// NEWSLETTER FORM

const newsletterForm = document.getElementById("newsletter-form");

const newsletterMessage = document.getElementById("newsletter-message");

if (newsletterForm && newsletterMessage) {

    newsletterForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const emailInput = newsletterForm.querySelector('input[type="email"]');

        if (!emailInput || !emailInput.checkValidity()) {

            newsletterMessage.textContent = "لطفاً ایمیل معتبر وارد کنید.";

            newsletterMessage.style.color = "#ef4056";

            return;

        }

        newsletterMessage.textContent =
            "درخواست شما در نسخه نمایشی ثبت شد.";

        newsletterMessage.style.color = "#16a36a";

        newsletterForm.reset();

    });

}


// BACK TO TOP

const backToTopButton = document.querySelector(".dk-back-top");

if (backToTopButton) {

    backToTopButton.addEventListener("click", function(event) {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// MAGAZINE LINKS

document.querySelectorAll(".dk-magazine-card").forEach(function(card) {

    card.addEventListener("click", function(event) {

        if (card.getAttribute("href") === "#") {

            event.preventDefault();

        }

    });

});
