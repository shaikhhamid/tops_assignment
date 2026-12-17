
$(document).ready(function () {

    //task 4
    $("#no-batches").hide();

    function checkBatches() {
        if ($(".batch:visible").length === 0) {
            $("#no-batches").show();
        } else {
            $("#no-batches").hide();
        }
    }

    $("#show_hindi").click(function () {
        $(".batch").hide();
        $(".hindi").show();
        checkBatches();
    });

    //task 1
    let total = $('.batch').length;
    console.log(total);
    
    //task 2
    $('#show_maths').click(function(){
        $('.batch').hide();
        $('.maths').show();
        checkBatches();
    })

    $('#show_science').click(function(){
        $('.batch').hide();
        $('.science').show();
        checkBatches();
    })

    $('#show_english').click(function(){
        $('.batch').hide();
        $('.english').show();
        checkBatches();
    })

    $('#show_all').click(function(){
        $('.batch').show();
        checkBatches();
    })
    
    //task 3
    $('#hide_evening').click(function(){
        $('li[data-time="evening"]').hide();
        $('li[data-time="morning"]').show();
        checkBatches();
    })

    $('#reset').click(function(){
        $('li[data-time]').show();
        checkBatches();
    })

});
