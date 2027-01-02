

// Hamburger Menu
// ============================================================================
$(document).ready(function () {
    const $window = $(window);
    const $header = $("#header");
    const $htmlBody = $("html, body");
    const $top = $('.js-sidefixed');
    const $btn = $('.js-top');
    let _scroH = 0;
    let _footerFromTop = 0;

    //init
    judegeDevice();
    $(window).on("resize", function () {
        let timer = null;
        if (timer != null) clearTimeout(timer);
        timer = setTimeout(function () {
            judegeDevice();
        }, 200); //end timer
    });
    

    $window.on('load', function () {
        const $footer = $(footer);

        $window.on("scroll", function () {

            _scroH = $window.scrollTop();
            _footerFromTop = $footer.offset().top - $window.height();
            // console.log('_footerFromTop:',_footerFromTop,' ,_scroH:',_scroH);


            if (_scroH > _footerFromTop) {
                $top.removeClass('is-fixed')
            } else {
                $top.addClass('is-fixed')
            }
        }).trigger("scroll");


        $window.resize(function () {
            //Recalculate the height of the footer from the top
            _footerFromTop = $footer.offset().top - $footer.height();
        }).resize();
    });

    $window.on("scroll", function () {
        $(".ani").each(function () {
            let item = $(this);
            let winTop =  $window.scrollTop() + $window.height();
            let pageTop = item.offset().top;
            if (winTop >= pageTop) {
                item.addClass("is-show");
            }
        });
    }).trigger("scroll");

    //top:go top
    $top.on('click', function () {
        $htmlBody.animate({ scrollTop: 0 }, 200, "easeOutExpo");
    });

    /*-- header --*/
    $(".js-headerToggle").on("click", function () {
        $header.toggleClass('is-open');
    });

    $(document).on("click",".mobile #header-menuNav > li",function() {
        let $this = $(this);
        // console.log(111);

        if ($this.hasClass('is-open')) {
            $this.removeClass('is-open').find('ul').slideUp(300, 'easeOutCirc');
        } else {
            $this.siblings('li.is-open').removeClass('is-open').find('ul').slideUp(600, 'easeOutCirc');
            $this.addClass('is-open').find('ul').slideDown(300, 'easeOutCirc');
        }
    });

    function judegeDevice() {
        //judge pc/mobile
        let device = $('body');
        if (/(iPhone|iPad|iPod|iOS|webOS)/i.test(navigator.userAgent)) {
            device.addClass('ios mobile');
        } else if (/(Android)/i.test(navigator.userAgent) || navigator.maxTouchPoints || navigator.msMaxTouchPoints) {
            device.addClass('android mobile');
        } else if ($window.width() < 991) {
            device.addClass('mobile').removeClass('pc');
        } else {
            device.addClass('pc').removeClass('mobile');
        }
    }

    /*-- tabs --*/
    let _tabIndex = $('.js-tabs li.is-active').index();
    // console.log('_tabIndex:', _tabIndex)
    $('.c-tab-content').eq(_tabIndex).fadeIn().siblings(".c-tab-content").hide();


    $('.js-tabs li').on('click', function (event) {
        let id = $(this).attr("tab-id");
        
        $('.js-tabs li[tab-id="' + id + '"]').addClass('is-active').siblings().removeClass('is-active');
        $("#" + id).stop().fadeIn().siblings(".c-tab-content").hide();
    });

    $('.c-article .js-tabs li').on('click', function (event) {
        event.preventDefault();
    });


});




/*-- modal --*/
function openModal(element) {
    if (typeof element === "string") element = document.querySelector(element);
    element.classList.add("is-active")
}
function closeModal(element) {
    if (typeof element === "string") element = document.querySelector(element);
    while (element.parentElement) {
        if (element.classList.contains("modal")) {
            element.classList.remove("is-active");
            return;
        }
        element = element.parentElement;
    }
}
function alertMsg(message) {
    document.querySelector(".js-modalMessage").innerHTML = message;
    openModal("#modal-custom");
}
