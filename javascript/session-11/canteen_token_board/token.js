//task 1

document.getElementById("status").textContent = "Preparing your Masala Dosa...";

console.log("Order placed");

setTimeout(function () {
    document.getElementById("status").textContent = "Token 42: Masala Dosa is ready";
}, 2000);

//task 2

function prepareStage(stageName, callback) {
    setTimeout(function () {
        document.getElementById("status").textContent = stageName;
        callback();
    }, 1000);
}

document.getElementById("status").textContent = "Order placed";

prepareStage("Cooking", function () {

    prepareStage("Packing", function () {

        prepareStage("Ready", function () {

            console.log("Masala Dosa preparation completed!");

        });

    });

});

//task 3

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

document.getElementById("status").textContent = "Order placed";

wait(1000)
    .then(() => {
        document.getElementById("status").textContent = "Cooking";
        return wait(1000);
    })
    .then(() => {
        document.getElementById("status").textContent = "Packing";
        return wait(1000);
    })
    .then(() => {
        document.getElementById("status").textContent = "Ready";
        console.log("Masala Dosa preparation completed!");
    });

//task 4

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

let tokennumber = 42;

async function runOrder() {

    let button = document.getElementById("orderbtn");

    button.disabled = true;

    let status = document.getElementById("status");

    status.textContent = "Preparing your Masala Dosa...";

    await wait(1000);
    status.textContent = "Cooking";

    await wait(1000);
    status.textContent = "Packing";

    await wait(1000);
    status.textContent = `Token ${tokennumber}: Masala Dosa is ready`;

    tokennumber++;

    button.disabled = false;
}