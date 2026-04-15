// Navbar 
$(window).scroll(function () {
          if ($(this).scrollTop() > 250) {
              $('.sticky-top').addClass('sticky-nav').css('top', '0px');
          } else {
              $('.sticky-top').removeClass('sticky-nav').css('top', '-100px');
          }
        });
// Navbar

// owal


        $(function() {
  // Owl Carousel
  var owl = $(".owl-carousel");
  owl.owlCarousel({
    margin: 30,
    loop: true,
    nav: true,
      navText: ['<span class="fa fa-chevron-left"></span>','<span class="fa fa-chevron-right"></span>'],
    responsive:{
        0:{
            items:1
        },
        600:{
            items:1
        },
        1000:{
            items:3
        }
    }
  });
});

// owal
