// ------------------------------
//  ウィンドウサイズに応じた処理
// ------------------------------
function mediaQueriesWin() {
    var width = $(window).width();

    // 一旦クリックイベントをリセット
    $(".has-child > a").off("click");

    if (width <= 768) {
        // スマホ版：アコーディオン開閉
        $(".has-child > a").on("click", function (e) {
            e.preventDefault(); // リンク（Onlineページ）への遷移を無効化
            var parentElem = $(this).parent();

            // 自分の子メニューを開閉
            $(parentElem).toggleClass("active");
            $(parentElem).children("ul").stop().slideToggle(300);
            return false;
        });
    } else {
        // PC版：リセット
        $(".has-child").removeClass("active");
        $(".has-child ul").removeAttr("style");
    }
}

$(function () {
    // ページ読み込み時に実行
    mediaQueriesWin();

    // ------------------------------
    //  ハンバーガーメニュー
    // ------------------------------
    $(".openbtn").on("click", function () {
        $(this).toggleClass("active");
        $("#g-nav").toggleClass("panelactive");
        $(".circle-bg").toggleClass("circleactive");

        // メニューを閉じたら子メニューもリセット
        if (!$("#g-nav").hasClass("panelactive")) {
            $(".has-child").removeClass("active");
            $(".has-child ul").slideUp(0);
        }
    });

    // ------------------------------
    //  スライダー
    // ------------------------------
    if ($(".slider").length) {
        $(".slider").slick({
            autoplay: true,
            infinite: true,
            speed: 500,
            slidesToShow: 3,
            slidesToScroll: 1,
            centerMode: true,
            variableWidth: true,
            dots: true
        });
    }
});

// リサイズ時に再判定
$(window).on("resize", function () {
    mediaQueriesWin();
});