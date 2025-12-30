$(function () {
  $('.tabbuttons >*').click(function () {
    $('.tabbuttons div p ').removeClass('on')
    $(this).find('p').addClass('on')
    $('.tabbuttons >*').removeClass('on')
    $(this).addClass('on')
    $('.pictures > *').fadeIn()

    let idx = $(this).index()
    $('.pictures > *').hide()
    $('.pictures > *').eq(idx).show()
  })

  const SLIDE_DELAY = 2500;

  var yurimslide = new Swiper(".yurimslide", {
    autoplay: {
      delay: SLIDE_DELAY,
      disableOnInteraction: false,
    },
    loop: true,
    loopAdditionalSlides: 1,

    on: {
      init: function () {
        runProgressBar(this);
      },
      slideChangeTransitionStart: function () {
        runProgressBar(this);
      },
    }, 
  });
  $('.playbt').on('click', function () {
    
    const $img = $(this).find('img');

    $(this).toggleClass('stop');

    if ($(this).hasClass('stop')) {
      yurimslide.autoplay.stop();  // ← 여기!!
      $img.attr('src', 'img/play.svg');
    } else {
    yurimslide.autoplay.start(); // ← 여기!!
      $img.attr('src', 'img/pause.svg');
    }
  });


  function runProgressBar(swiper) {
    // 1) 모든 슬라이드의 bar를 먼저 0으로 초기화
    $(swiper.slides)
      .find('.progressbarinner')
      .stop(true, true)
      .css('width', 0);

    // 2) 현재 활성 슬라이드의 bar만 다시 애니메이션
    const $currentBar = $(swiper.slides[swiper.activeIndex]).find('.progressbarinner');

    $currentBar.animate(
      { width: '100%' },
      SLIDE_DELAY,
      'linear'
    );
  }

   $(window).scroll(function () {
       
        if ($(window).scrollTop() >= 300) {
          
            $('.gotop').fadeIn()
        }else {
          
            $('.gotop').fadeOut()
        }

    })

  $('.gotop').click(function (e) {
    e.preventDefault()
    $('html , body').animate({
      scrollTop: 0
    }, 700)
  })

})