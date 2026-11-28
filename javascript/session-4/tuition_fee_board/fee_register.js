//task 1
let fees = [1800,2200,1500,2500,1800,3000,1200,2000];
let total = 0;
for(let i=0; i<fees.length;i++){
    console.log(`Student ${i + 1}: ${fees[i]}`);
    total = total + fees[i];
}
console.log("Total Monthly Fees: " + total);


//task 2
console.log("============= task 2   ===================");

let due = 16000;

while (due > 0) {
    due = Math.max(due - 3000, 0);

    console.log("Remaining Due: ₹" + due);
}

//task 3

console.log("============= task 3 =====================");


let attempt = 1;

do {
    if (attempt === 3) {
        console.log(`Attempt ${attempt}: paid`);
    } else {
        console.log(`Attempt ${attempt}: failed`);
    }

    attempt++;
} while (attempt <= 5 && attempt - 1 !== 3);

//task 4

console.log("============= task 4 ========================");


console.log("Fees using for...of:");

for (let fee of fees) {
    if (fee < 1500) {
        continue;
    }

    console.log(`Fee: ${fee}`);
}

console.log("Fees using forEach:");

fees.forEach(function(fee) {
    if (fee < 1500) {
        return;
    }

    console.log(`Fee: ₹${fee}`);
});

