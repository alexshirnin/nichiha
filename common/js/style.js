$(document).ready(function () {


    // advantagesSlider();
    // catalogSeriesSlider();
    // stagesSlider();
    // reviewSlider();
    // tabs();
    // clientTabNumbers();
    // tooltip();
    // showProductContent();
    // productSlider();
    //configuratorFormOptions ();

    // $(window).on('resize', function(){
    //     advantagesSlider();
    //     catalogSeriesSlider();
    //     stagesSlider();
    // }).trigger('resize');
})// ready

$(window).scroll(function() {

})// scroll

$(window).on('load', function() {
    $('.configurator-form__block .nice-select .option').click(function () {
        console.log($(this).html())
    })
})

function advantagesSlider() {
    if($(window).width() > 992) {
        $('.advantages-slider').trigger('destroy.owl.carousel');
    }
    else {
        $('.advantages-slider').owlCarousel({
            loop: true,
            stagePadding: 100,
            margin: 15,
            nav: true,
            dots: false,
            navText: [
                '<svg width="42" height="11" viewBox="0 0 42 11" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                    '<path d="M6.24264 1.41739L2 5.66003L6.24264 9.90267" stroke="#009B40" stroke-width="1.6"/>' +
                    '<path d="M42 5.66003L2 5.66004" stroke="#009B40" stroke-width="1.6"/>' +
                '</svg>',
                '<svg width="43" height="11" viewBox="0 0 43 11" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                    '<path d="M0.514648 5.66003L40.5146 5.66004" stroke="#009B40" stroke-width="1.6"/>' +
                    '<path d="M36.7574 1.41739L41 5.66003L36.7574 9.90267" stroke="#009B40" stroke-width="1.6"/>' +
                '</svg>'
            ],
            responsive: {
                 0: {
                    items: 1,
                    stagePadding: 0,
                },
                350: {
                    items: 1,
                    stagePadding: 20,
                },
                420: {
                    items: 1,
                    stagePadding: 50,
                },
                500: {
                    items: 1,
                    stagePadding: 100,
                },
                600: {
                    items: 2,
                    stagePadding: 20,
                },
                650: {
                    items: 2,
                    stagePadding: 50,
                },
                768: {
                    items: 2,
                    stagePadding: 100,
                },
            }
        });
    }
}

function catalogSeriesSlider() {
    if($(window).width() > 992) {
        $('.catalog__series-slider').trigger('destroy.owl.carousel');
    }
    else {
        $('.catalog__series-slider').owlCarousel({
            loop: true,
            stagePadding: 100,
            margin: 15,
            nav: true,
            dots: false,
            navText: [
                '<svg width="42" height="11" viewBox="0 0 42 11" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                    '<path d="M6.24264 1.41739L2 5.66003L6.24264 9.90267" stroke="#009B40" stroke-width="1.6"/>' +
                    '<path d="M42 5.66003L2 5.66004" stroke="#009B40" stroke-width="1.6"/>' +
                '</svg>',
                '<svg width="43" height="11" viewBox="0 0 43 11" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                    '<path d="M0.514648 5.66003L40.5146 5.66004" stroke="#009B40" stroke-width="1.6"/>' +
                    '<path d="M36.7574 1.41739L41 5.66003L36.7574 9.90267" stroke="#009B40" stroke-width="1.6"/>' +
                '</svg>'
            ],
            responsive: {
                 0: {
                    items: 1,
                    stagePadding: 0,
                },
                350: {
                    items: 1,
                    stagePadding: 20,
                },
                420: {
                    items: 1,
                    stagePadding: 50,
                },
                500: {
                    items: 1,
                    stagePadding: 100,
                },
                600: {
                    items: 2,
                    stagePadding: 20,
                },
                650: {
                    items: 2,
                    stagePadding: 50,
                },
                768: {
                    items: 2,
                    stagePadding: 100,
                },
            }
        });
    }
}

function stagesSlider() {
    let stagesInfo = $('.stages-work .stages__info').clone();
    let stagesInfoHtml = stagesInfo.html();

    if($(window).width() > 768) {
        $('.stages-slider').trigger('destroy.owl.carousel');

        // перемещаем заголовок в карусель когда она не активна
        $('.stages-work .stages__info').remove();
        $('.stages-work .stages__wrap').prepend('<div class="stages__info">'+stagesInfoHtml+'</div>')
        //
    }
    else {
        // перемещаем заголовок из карусели
        $('.stages-work .stages__info').remove();
        $('.stages-work > .container').prepend('<div class="stages__info">'+stagesInfoHtml+'</div>')
        //

        $('.stages-slider').owlCarousel({
            loop: true,
            stagePadding: 100,
            margin: 15,
            nav: true,
            dots: false,
            navText: [
                '<svg width="42" height="11" viewBox="0 0 42 11" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                '<path d="M6.24264 1.41739L2 5.66003L6.24264 9.90267" stroke="#009B40" stroke-width="1.6"/>' +
                '<path d="M42 5.66003L2 5.66004" stroke="#009B40" stroke-width="1.6"/>' +
                '</svg>',
                '<svg width="43" height="11" viewBox="0 0 43 11" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                '<path d="M0.514648 5.66003L40.5146 5.66004" stroke="#009B40" stroke-width="1.6"/>' +
                '<path d="M36.7574 1.41739L41 5.66003L36.7574 9.90267" stroke="#009B40" stroke-width="1.6"/>' +
                '</svg>'
            ],
            responsive: {
                0: {
                    items: 1,
                    stagePadding: 0,
                },
                350: {
                    items: 1,
                    stagePadding: 20,
                },
                420: {
                    items: 1,
                    stagePadding: 50,
                },
                500: {
                    items: 1,
                    stagePadding: 100,
                },
                600: {
                    items: 2,
                    stagePadding: 20,
                },
                650: {
                    items: 2,
                    stagePadding: 50,
                },
                768: {
                    items: 2,
                    stagePadding: 100,
                },
            }
        });
    }
}

function reviewSlider() {
    $('.review-slider').owlCarousel({
        loop: true,
        stagePadding: 100,
        margin: 15,
        nav: true,
        dots: false,
        navText: [
            '<svg width="42" height="11" viewBox="0 0 42 11" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<path d="M6.24264 1.41739L2 5.66003L6.24264 9.90267" stroke="#009B40" stroke-width="1.6"/>' +
            '<path d="M42 5.66003L2 5.66004" stroke="#009B40" stroke-width="1.6"/>' +
            '</svg>',
            '<svg width="43" height="11" viewBox="0 0 43 11" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<path d="M0.514648 5.66003L40.5146 5.66004" stroke="#009B40" stroke-width="1.6"/>' +
            '<path d="M36.7574 1.41739L41 5.66003L36.7574 9.90267" stroke="#009B40" stroke-width="1.6"/>' +
            '</svg>'
        ],
        responsive: {
            0: {
                items: 1,
                stagePadding: 20,
            },
            400: {
                items: 1,
                stagePadding: 50,
            },
            500: {
                items: 1,
                stagePadding: 100,
            },
            650: {
                items: 2,
                stagePadding: 50,
            },
            768: {
                items: 2,
                stagePadding: 100,
            },
            1100: {
                items: 3,
                stagePadding: 100,
            },
            1300: {
                dots: true,
                items: 4,
                stagePadding: 100,
            },
            1400: {
                dots: true,
                items: 4,
                stagePadding: 100,
            },
            1600: {
                dots: true,
                items: 5,
                stagePadding: 100,
            },
        }
    });
}

function tabs() {
    let tabLink = $('.c-tab-link');
    let tabContent = $('.c-tab-pane');

    tabLink.first().addClass('_active');
    tabContent.first().addClass('_active');

    tabLink.on('click', function(e){
        e.preventDefault();

        tabLink.removeClass('_active');
        $(this).addClass('_active');

        tabContent.removeClass('_active');
        $($(this).attr('href')).addClass('_active');
    });
}

function clientTabNumbers() {
    $('.clients__tabs .clients__about').each(function (){
        $(this).find('.clients__about__point').each(function (i){
            i = i + 1;
            $(this).prepend('<span class="_number">0' + i + '</span>')
        })
    });
}

function tooltip() {
    $('.tooltip-block').hover(
        function(event) {
            var tooltipText = $(this).data('tooltip');
            if (tooltipText !== '') {
                var tooltip = $('.tooltip');
                tooltip.text(tooltipText).css('display', 'block');

                // Определяем начальные координаты подсказки
                var tooltipX = event.pageX + 10;
                var tooltipY = event.pageY + 10;

                // Проверяем ширину и высоту подсказки
                var tooltipWidth = tooltip.outerWidth();
                var tooltipHeight = tooltip.outerHeight();

                // Корректируем позицию, если подсказка выходит за границы экрана
                if (tooltipX + tooltipWidth > $(window).width()) {
                    tooltipX = event.pageX - tooltipWidth - 10;
                }
                if (tooltipY + tooltipHeight > $(window).height()) {
                    tooltipY = event.pageY - tooltipHeight - 10;
                }

                tooltip.css({
                    left: tooltipX + 'px',
                    top: tooltipY + 'px'
                });
            }
        },
        function() {
            $('.tooltip').css('display', 'none');
        }
    );

    $('.tooltip-block').mousemove(function(event) {
        var tooltip = $('.tooltip');

        // Определяем начальные координаты подсказки
        var tooltipX = event.pageX + 10;
        var tooltipY = event.pageY + 10;

        // Проверяем ширину и высоту подсказки
        var tooltipWidth = tooltip.outerWidth();
        var tooltipHeight = tooltip.outerHeight();

        // Корректируем позицию, если подсказка выходит за границы экрана
        if (tooltipX + tooltipWidth > $(window).width()) {
            tooltipX = event.pageX - tooltipWidth - 10;
        }
        if (tooltipY + tooltipHeight > $(window).height()) {
            tooltipY = event.pageY - tooltipHeight - 10;
        }

        tooltip.css({
            left: tooltipX + 'px',
            top: tooltipY + 'px'
        });
    });
}

function showProductContent() {
    let about = $('.product-block._about');
    let aboutContent = $('.product-block._about .product-info-content');
    let aboutHeight = aboutContent.height();
    if(aboutHeight > 75) {
        aboutContent.addClass('_js-hide-content');
    }
    if (aboutContent.hasClass('_js-hide-content')){
        about.append('<div class="_more-content">Подробнее</div>');
    }

    let characteristics = $('.product-block._characteristics');
    let characteristicsContent = $('.product-block._characteristics .product-info-content');
    let characteristicsHeight = characteristicsContent.height();
    if(characteristicsHeight > 105) {
        characteristicsContent.addClass('_js-hide-content');
    }
    if (characteristicsContent.hasClass('_js-hide-content')){
        characteristics.append('<div class="_more-content">Все характеристики</div>');
    }

    $('.product-block ._more-content').click(function () {
        $(this).parents('.product-block').find('._js-hide-content').removeClass('_js-hide-content');
        $(this).hide();
    })
}

function productSlider() {
    var carousel = $('.product-slider');
    var dots = $(carousel).next();
    $(carousel).find('._image img').each(function() {
        var ico = $(this).attr('src');
        dots.append('<span class="img" style="background: url('+ico+')"></span>');
    });
    carousel.owlCarousel({
        items: 1,
        margin: 5,
        nav: false,
        dots: true,
        loop: false,
        animateOut: 'fadeOut',
        dotsContainer: dots,/*Указываем класс блока пагинации*/
        autoplayHoverPause: true,
        onInitialized: carouselInitialized
    });
    dots.appendTo(carousel);
    function carouselInitialized () {
        dots.find('.img').click(function () {
            carousel.trigger('to.owl.carousel', [$(this).index(), 300]);
        });
    }
}

window.onload = function () {
    var scr = $(".product-slider__preview");
    scr.mousedown(function () {
        var startX = this.scrollLeft + event.pageX;
        var startY = this.scrollTop + event.pageY;
        scr.mousemove(function () {
            this.scrollLeft = startX - event.pageX;
            this.scrollTop = startY - event.pageY;
            return false;
        });
    });
    $(window).mouseup(function () {
        scr.off("mousemove");
    });
}

function configuratorFormOptions () {
    $('.configurator-form ._options__point span:not(".tooltip-block")').click(function () {
        $(this).parents('.configurator-form ._options__point').toggleClass('_active');
    })
}

function searchOpen() {
    $(this).click(function (){
        $('.top-search').addClass('_show')
    })
}
