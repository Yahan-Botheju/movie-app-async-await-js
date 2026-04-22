 const swiper = new Swiper('.image-container-main', {
	loop: true,

	slidesPerView: 4,
	spaceBetween: 20,

	autoplay: {
		delay: 2500,
		disableOnInteraction: false,
	},

	pagination: {
		el: '.swiper-pagination',
		clickable: true,
	},

	breakpoints: {
		0: { slidesPerView: 1 },
		576: { slidesPerView: 2 },
		768: { slidesPerView: 3 },
		1024: { slidesPerView: 4 },
	},
});
