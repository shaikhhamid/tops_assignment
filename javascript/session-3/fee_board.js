//task 1
let monthlyFee=1800;

let months = 6;
let siblingDiscount = 10;
let lateDays = 4;

// Calculate total fee
let totalFee = monthlyFee * months;

// Calculate 10% sibling discount
let discount = (totalFee * siblingDiscount) / 100;

// Calculate late fee
let lateFee = lateDays * 50;

// Calculate final payable amount
let netPayable = totalFee - discount + lateFee;

console.log("Monthly Fee:", monthlyFee);
console.log("Total Fee:", totalFee);
console.log("Sibling Discount:", discount);
console.log("Late Fee:", lateFee);
console.log("Net Payable:", netPayable);


//task 2

// Student 1
let attendancePercent = 80;
let feePaid = true;
let hasPermission = false;

let canWriteTest =
    (attendancePercent >= 75 && feePaid === true) || hasPermission;

console.log("Student 1 can write test:", canWriteTest);


// Student 2 - Reassign the same variables
attendancePercent = 70;
feePaid = false;
hasPermission = true;

canWriteTest =
    (attendancePercent >= 75 && feePaid === true) || hasPermission;

console.log("Student 2 can write test:", canWriteTest);


// Student 3 - Reassign the same variables
attendancePercent = 60;
feePaid = true;
hasPermission = false;

canWriteTest =
    (attendancePercent >= 75 && feePaid === true) || hasPermission;

console.log("Student 3 can write test:", canWriteTest);


//task 3

monthlyFee = 1200;
let feeBand;

// Test 1
if (monthlyFee < 1500) {
    feeBand = "Basic";
} else if (monthlyFee <= 2500) {
    feeBand = "Standard";
} else {
    feeBand = "Premium";
}

let paymentStatus = true;
console.log(feeBand + " - " + (paymentStatus ? "Paid" : "Due"));


// check 2
monthlyFee = 1800;

if (monthlyFee < 1500) {
    feeBand = "Basic";
} else if (monthlyFee <= 2500) {
    feeBand = "Standard";
} else {
    feeBand = "Premium";
}

paymentStatus = false;
console.log(feeBand + " - " + (paymentStatus ? "Paid" : "Due"));


// check 3
monthlyFee = 2500;

if (monthlyFee < 1500) {
    feeBand = "Basic";
} else if (monthlyFee <= 2500) {
    feeBand = "Standard";
} else {
    feeBand = "Premium";
}

paymentStatus = true;
console.log(feeBand + " - " + (paymentStatus ? "Paid" : "Due"));


// check 4
monthlyFee = 3000;

if (monthlyFee < 1500) {
    feeBand = "Basic";
} else if (monthlyFee <= 2500) {
    feeBand = "Standard";
} else {
    feeBand = "Premium";
}

paymentStatus = false;
console.log(feeBand + " - " + (paymentStatus ? "Paid" : "Due"));

//task 4


let value;

console.log(0 ? "truthy" : "falsy");

value = "";
console.log(value ? "truthy" : "falsy");

value = "0";
console.log(value ? "truthy" : "falsy");

value = null;
console.log(value ? "truthy" : "falsy");

value = undefined;
console.log(value ? "truthy" : "falsy");

value = NaN;
console.log(value ? "truthy" : "falsy");

value = [];
console.log(value ? "truthy" : "falsy");

value = "Aarav";
console.log(value ? "truthy" : "falsy");

