$(document).ready(function() {
    // Fade in sections and elements when scrolling
    function checkVisibility() {
        $('section, .fade-in-element').each(function(i) {
            var top_of_element = $(this).offset().top;
            var bottom_of_window = $(window).scrollTop() + $(window).height();
            if (bottom_of_window > top_of_element + 50) {
                var el = $(this);
                setTimeout(function() {
                    el.addClass('visible');
                }, i * 150); // stagger 150ms
            }
        });
    }

    checkVisibility(); // initial
    $(window).scroll(checkVisibility);

    // Smooth scroll for navbar links
    $('.navbar-nav a').on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 70
            }, 800);
        }
    });

    // Highlight navbar links on scroll
    var sections = $('section, #homeCarousel'); // all sections + carousel
    var navLinks = $('.navbar-nav a');

    $(window).on('scroll', function() {
        var currentScroll = $(this).scrollTop() + 80; // offset for navbar height
        sections.each(function() {
            var sectionTop = $(this).offset().top;
            var sectionBottom = sectionTop + $(this).outerHeight();
            var id = $(this).attr('id');

            if (currentScroll >= sectionTop && currentScroll < sectionBottom) {
                navLinks.removeClass('active');
                navLinks.each(function() {
                    if ($(this).attr('href') === '#' + id) {
                        $(this).addClass('active');
                    }
                });
            }
        });
    });
});


$(document).ready(function() {
    var $carousel = $('#homeCarousel');

    // Before slide: reset captions
    $carousel.on('slide.bs.carousel', function(e) {
        $(e.relatedTarget).find('.caption-title, .caption-text').css({
            'opacity': 0,
            'transform': 'translateY(30px)'
        });
    });

    // After slide: animate captions
    $carousel.on('slid.bs.carousel', function(e) {
        $(e.relatedTarget).find('.caption-title, .caption-text').css({
            'opacity': 1,
            'transform': 'translateY(0)',
            'transition': 'all 1s ease'
        });
    });
});


$(document).ready(function() {
    function checkFade() {
        $('.fade-in-element').each(function() {
            var top_of_element = $(this).offset().top;
            var bottom_of_window = $(window).scrollTop() + $(window).height();
            if (bottom_of_window > top_of_element + 50) {
                $(this).addClass('visible');
            }
        });
    }

    checkFade(); // initial
    $(window).scroll(checkFade);
});


$(document).ready(function(){
    $('.partners-slider').slick({
        slidesToShow: 6,       // Number of logos to show
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 0,      // Continuous scroll effect
        speed: 3000,           // Scroll speed
        cssEase: 'linear',
        infinite: true,
        arrows: false,
        dots: false,
        pauseOnHover: false,
        responsive: [
            {
                breakpoint: 1200,
                settings: { slidesToShow: 5 }
            },
            {
                breakpoint: 992,
                settings: { slidesToShow: 4 }
            },
            {
                breakpoint: 768,
                settings: { slidesToShow: 3 }
            },
            {
                breakpoint: 576,
                settings: { slidesToShow: 2 }
            }
        ]
    });
});


$(document).ready(function(){
    $('.team-slider').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        speed: 1000,
        infinite: true,
        arrows: true,
        dots: false,
        responsive: [
            { breakpoint: 1200, settings: { slidesToShow: 3 } },
            { breakpoint: 992,  settings: { slidesToShow: 2 } },
            { breakpoint: 576,  settings: { slidesToShow: 1 } }
        ]
    });
});


const storyList = document.getElementById("storyList");

setInterval(() => {
    const firstItem = storyList.children[0];

    /* Slide Animation */
    storyList.style.transition = "transform 0.8s ease";
    storyList.style.transform = "translateY(-180px)";

    setTimeout(() => {
        storyList.style.transition = "none";
        storyList.style.transform = "translateY(0)";

        /* Move first story to bottom */
        storyList.appendChild(firstItem);
    }, 800);

}, 3000); // every 3 seconds


$(document).ready(function(){
    $('.testimonial-slider').slick({
        dots: true,
        arrows: false,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 2500,
        speed: 700,
        slidesToShow: 3,
        slidesToScroll: 1,
        pauseOnHover: false,

        responsive: [
            {
                breakpoint: 992, /* Tablet */
                settings: {
                    slidesToShow: 2
                }
            },
            {
                breakpoint: 768, /* Mobile */
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    });
});




