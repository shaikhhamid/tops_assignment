//task 1

function calcNetFee(months, monthlyFee, discountPercent) {
    let totalFee = months * monthlyFee;

    let discount = totalFee * discountPercent / 100;

    let netFee = totalFee - discount;

    return netFee;
}

// Test 1
console.log(calcNetFee(6, 1800, 10));

// Test 2
console.log(calcNetFee(3, 2200, 0));

//task 2

console.log("============ task 2 ===============");

let lateFee = function (days) {
    let fee;

    if (days <= 5) {
        fee = days * 50;
    } else {
        fee = (5 * 50) + ((days - 5) * 100);
    }

    return fee;
};

// Test cases
console.log(lateFee(3));
console.log(lateFee(5));
console.log(lateFee(8));

//task 3

console.log("================= task 3 ==============");

const formatRupees = amount => "₹" + amount.toLocaleString("en-IN");

// Test cases
console.log(formatRupees(950));
console.log(formatRupees(9720));
console.log(formatRupees(125000));

//task 4

console.log("================= task 4 ==============");


function buildReceipt(name, months, monthlyFee, discountPercent, lateDays) {

    let fee = calcNetFee(months, monthlyFee, discountPercent);

    let late = lateFee(lateDays);

    let total = fee + late;

    return `${name} | Fee ${formatRupees(fee)} | Late ${formatRupees(late)} | Total ${formatRupees(total)}`;
}

// Test receipts for three students
console.log(buildReceipt("Aarav", 6, 1800, 10, 3));

console.log(buildReceipt("Hamid", 3, 2200, 0, 0));

console.log(buildReceipt("Danish", 8, 2500, 20, 8));



