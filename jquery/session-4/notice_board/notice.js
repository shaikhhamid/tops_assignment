$(document).ready(function(){

    //task 1
    /*$('#load-notices').on('click',function(){
        $.getJSON('https://jsonplaceholder.typicode.com/posts?_limit=6',function(data){

            $.each(data,function(index, post) { 
                $('#notice').append('<h3> Title: ' +post.title+ '</h3>' + '<p>' +post.body+ '</p>');
            });
           
        });    
    })*/
   

    //task 2
    $('#load-notices').on('click',function(){

        $("#notice-area").html("Loading notices...");
       
        $.ajax({
            url:'https://jsonplaceholder.typicode.com/posts?_limit=6',
            method:'GET',
            dataType:'json'
        })

        .done(function (data) {

            $("#notice-area").empty();

            $.each(data, function (index, post) {

                $('#notice-area').append('<h3> Title: ' +post.title+ '</h3>' + '<p>' +post.body+ '</p>');

            });

        })

        .fail(function () {

            $("#notice-area").text("could not load notices. check your internet.");

        });
    })

    //task 3
    $('#block-filter').on('change',function(){

        let value = $(this).val();

        $.getJSON('https://jsonplaceholder.typicode.com/posts?_limit=6',
            { userId: value },function(data){

            $("#notice-area").empty();

            $.each(data, function (index, post) {

                $('#notice-area').append('<h3> Title: ' +post.title+ '</h3>' + '<p>' +post.body+ '</p>');

            });        

        }).fail(function () {

            $("#notice-area").text("could not load notices. check your internet.");

        });


    })
    
});