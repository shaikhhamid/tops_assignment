
$(document).ready(function () {

    //task 1
    let products = JSON.parse($('#product-data').text());

    console.log("total products:", products.length);

    //task 2 
    $('#search-box').on('keyup',function(){

        let search = $(this).val().toLowerCase();

        $('#suggestions').empty();

        if (search.length >= 2) {

            let results = products.filter(function (product) {
                return product.name.toLowerCase().includes(search);
            }).slice(0, 5);

            results.forEach(function (product) {
                $('#suggestions').append(
                    $('<li>').text(product.name).attr('data-id', product.id)
                );
            });

        }
        
    });

    //task 3 
     $('#suggestions').on('click','li',function(){

        let pid = Number($(this).attr('data-id'));

        let select = products.find(function (product){
            return product.id === pid;
        });

        if(select){

            $('#search-box').val(select.name);

            $('#suggestions').hide();

            $('#product-name').text(select.name);
            $('#product-category').text(select.category);
            $('#product-price').text('₹' + select.price);

            $('#product-card').show();
        }
    });

    //task 4
    $('#search-box').on('keyup',function(){

        let search = $(this).val().trim().toLowerCase();

        $('#suggestions').empty();

        $('#product-card').hide();

        if (search.length === 0) {
            $('#suggestions').hide();
            return;
        }

        if (search.length < 2) {
            $('#suggestions').hide();
            return;
        }

        let results = products.filter(function (product) {
            return product.name.toLowerCase().includes(search);
        }).slice(0, 5);

        $('#suggestions').show();

        if (results.length > 0) {

            results.forEach(function (product) {

                $('#suggestions').append(
                    $('<li>').text(product.name).attr('data-id', product.id)
                );

            });

        } 
        else 
        {
            $('#suggestions').append(
                $('<li>').text('No product found')
            );

        }

    });

});
