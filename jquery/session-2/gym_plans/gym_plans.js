$(document).ready(function () {

    //task 1
    $(".view-btn").click(function () {

        $(this).next(".benefits").stop(true,true).slideToggle();

        if ($(this).text() === "View Benefits") {
            $(this).text("Hide Benefits");
        } else {
            $(this).text("View Benefits");
        }

    });

    //task 2
    $("#btn_offer").click(function () {

        $("#offer").stop(true, true)
            .fadeIn(400)
            .delay(2000)
            .fadeOut(400);

    });

    //task 3
    $("#btn_book_trial").click(function () {

        $("#trial-box").stop(true,true).fadeIn();

    });

    $("#close_trial").click(function (event) {

        event.preventDefault();

        $("#trial-box").hide();

    });

});