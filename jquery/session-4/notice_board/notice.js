$(document).ready(function () {

    //task 1
    /*$('#load-notices').on('click',function(){
        $.getJSON('https://jsonplaceholder.typicode.com/posts?_limit=6',function(data){

            $.each(data,function(index, post) { 
                $('#notice').append('<h3> Title: ' +post.title+ '</h3>' + '<p>' +post.body+ '</p>');
            });
           
        });    
    })*/


    //task 2
    $('#load-notices').on('click', function () {

        $("#notice-area").html("Loading notices...");

        $.ajax({
            url: 'https://jsonplaceholder.typicode.com/posts?_limit=6',
            method: 'GET',
            dataType: 'json'
        })

            .done(function (data) {

                $("#notice-area").empty();

                $.each(data, function (index, post) {

                    $('#notice-area').append('<h3> Title: ' + post.title + '</h3>' + '<p>' + post.body + '</p>');

                });

            })

            .fail(function () {

                $("#notice-area").text("could not load notices. check your internet.");

            });
    })

    //task 3
    $('#block-filter').on('change', function () {

        let value = $(this).val();

        $.getJSON('https://jsonplaceholder.typicode.com/posts?_limit=6',
            { userId: value }, function (data) {

                $("#notice-area").empty();

                $.each(data, function (index, post) {

                    $('#notice-area').append('<h3> Title: ' + post.title + '</h3>' + '<p>' + post.body + '</p>');

                });

            }).fail(function () {

                $("#notice-area").text("could not load notices. check your internet.");

            });
    })

    //task 4
    document.addEventListener("DOMContentLoaded", function () {

        const blockfilter = ("#block-filter");
        const loadbutton = ("#load-notices");
        const noticearea = ("#notice-area");

        function loadNotices(value) {

            $("#notice-area").html("Loading notices...");

            let url = "https://jsonplaceholder.typicode.com/posts";

            if (value !== "") {
                url += "?userId=" + encodeURIComponent(value);
            }

            fetch(url).then(function (response) {

                if (!response.ok) {
                    throw new Error("HTTP error: " + response.status);
                }

                return response.json();

            })
                .then(function (data) {

                    noticeArea.innerHTML = "";

                    if (data.length === 0) {
                        noticeArea.textContent =
                            "No notices for this block";
                        return;
                    }

                    data.forEach(function (post) {

                        let notice = document.createElement("div");
                        notice.classList.add("notice");

                        let title = document.createElement("h3");
                        title.textContent = post.title;

                        let body = document.createElement("p");
                        body.textContent = post.body;

                        notice.appendChild(title);
                        notice.appendChild(body);

                        noticeArea.appendChild(notice);

                    });

                })
                .catch(function (error) {

                    console.error("Error loading notices:", error);

                    noticeArea.textContent =
                        "Could not load notices. Check your internet.";

                });

        }

        loadButton.addEventListener("click", function () {

            loadNotices(blockFilter.value);

        });

        blockFilter.addEventListener("change", function () {

            loadNotices(this.value);

        });

    });



});