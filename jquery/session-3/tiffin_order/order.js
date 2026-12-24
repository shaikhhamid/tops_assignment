$(document).ready(function(){

    //task 1
    $('#plan').on('change',function(){
        let value=Number($(this).val()); 
        let price=$('#price').text(value);
    });
    
    //task 2 and task 3 mix up
    function updateTotal(){

        let price=Number($('#plan').val());
        let days=Number($('#days').val())

        $('#price').text('Price per day: ₹' + price);

        if($('#days').val()==='' || days < 1 || days > 30){

            $('#total').text('enter days from 1 to 30')

            $('#total').css({
                'color':'black',
                'font-weight':'normal'
            });

            $('#bulk').html();
        }
        else{

            let total = price * days;
            $('#total').text('total: ₹' +total);

            if (total >= 2000) {

                $('#total').css({
                    'color': 'green',
                    'font-weight': 'bold'
                });

                $('#bulk').html(
                    '<strong>Bulk order: 5% off at delivery</strong>'
                );

            } else {

                $('#total').css({
                    'color': 'black',
                    'font-weight': 'normal'
                });

                $('#bulk').html('');

            }
 
        }
    }

    $('#plan').on('change',function(){
        updateTotal();
    });

    $('#days').keyup(function(){
        updateTotal();
    });

    //task 4

    $('#add-order').click(function() {

        let price = Number($('#plan').val());
        let days = Number($('#days').val());

    
        if ($('#days').val() === '' || !Number.isInteger(days) || days < 1 || days > 30) {

            $('#order-error')
                .text('Please enter valid days from 1 to 30.')
                .css('color', 'red');
            return;
        }

        let total = price * days;

        
        let planname = $('#plan option:selected').text();
        planname = planname.split(' ₹')[0];

        $('#order-list').append(
            '<li class="list-group-item">' +
            planname + ' x ' + days +
            ' days - ₹' + total +
            '</li>'
        );

    
        $('#order-error').text('');

    });


    $('#clear-order').click(function() {

        $('#order-list').empty();

        $('#order-error').text('');

    });

});