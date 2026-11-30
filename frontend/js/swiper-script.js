const swiper = new Swiper('.js-carousel', {
    loop: true,
    slidesPerView: 1,
    slidesPerGroup: 1,
    centeredSlides: false,
    spaceBetween: 30,
    roundLengths: true,

    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },

    // Responsive breakpoints
    breakpoints: {
        0: { slidesPerView: 1},
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
    },

    // Pagination
    pagination: {
        el: '.js-carousel-pagination',
        clickable: true,
        dynamicBullets: true,
    },

    navigation: {
        nextEl: '.js-carousel-next',
        prevEl: '.js-carousel-prev'
    }
});
