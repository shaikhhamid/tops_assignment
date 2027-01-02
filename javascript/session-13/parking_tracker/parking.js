let parkedVehicles = [];
let attempts = 0;


function validateVehicleNo(no) {
    if (no.length !== 10 || !no.startsWith("GJ")) {
        throw new Error("Invalid vehicle number");
    }
}


function parkVehicle(no) {

    validateVehicleNo(no);


    // Bug fixed: Corrected the array variable spelling.
    if (parkedVehicles.includes(no)) {
        let err = new Error("Vehicle already parked");
        err.name = "DuplicateError";
        throw err;
    }

    if (parkedVehicles.length >= 5) {
        let err = new Error("Parking full");
        err.name = "ParkingFullError";
        throw err;
    }

    parkedVehicles.push(no);

    return "Vehicle parked successfully";
}

//for task 1 event
/*document.getElementById("parkbtn").addEventListener("click", function () {

    let no = document.getElementById("vehicleno").value;
    let msg = document.getElementById("msg");

    try {
        validateVehicleNo(no);

        msg.textContent = "Vehicle parked successfully";
        msg.style.color = "green";

    } catch (error) {
        msg.textContent = error.message;
        msg.style.color = "red";
    }

});*/

//for task 2 event

/*document.getElementById("parkbtn").addEventListener("click", function () {

    let no = document.getElementById("vehicleno").value.trim();
    let msg = document.getElementById("msg");

    try {

        const result = parkVehicle(no);

        msg.textContent = result;
        msg.style.color = "green";

    } catch (error) {

        if (error.name === "DuplicateError") {
            msg.textContent = "Error: Vehicle already parked!";
        }
        else if (error.name === "ParkingFullError") {
            msg.textContent = "Error: Parking slots are full!";
        }
        else {
            msg.textContent = error.message;
        }

        msg.style.color = "red";
    }

});*/

//for task 3 event

let input = document.getElementById("vehicleno");
let msg = document.getElementById("msg");
let attemptdisplay = document.getElementById("attempts");

document.getElementById("parkbtn").addEventListener("click", function () {

    let no = input.value.trim();

    try {

        const result = parkVehicle(no);

        msg.textContent = result;
        msg.style.color = "green";

    } catch (error) {

        if (error.name === "DuplicateError") {
            msg.textContent = "Error: Vehicle already parked!";
        }
        else if (error.name === "ParkingFullError") {
            msg.textContent = "Error: Parking slots are full!";
        }
        else {
            msg.textContent = error.message;
        }

        msg.style.color = "red";

    } finally {

        attempts++;

        attemptdisplay.textContent = attempts;

        input.value = "";
        input.focus();

    }

});
