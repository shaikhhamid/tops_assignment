//task 1

let society_name=document.getElementById('boardTitle');
society_name.innerHTML='welcome, <span style="font-weight:bold">abc society</span>'

let date=document.getElementById('boardDate');
date.innerHTML='<span>Updated: 12 Nov</span>';

let urgentNotice=document.querySelector("li.urgent");
urgentNotice.style.color='red';
urgentNotice.style.fontWeight='bold';
urgentNotice.style.backgroundColor='yellow';

let count=3;

let noticeList=document.getElementById("noticeList");
let nc = document.getElementById('noticeCount');

let addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", function () {

    let text = document.getElementById("newNotice").value;

    noticeList.innerHTML += "<li>" + text + "</li>";

    count = count + 1;

    nc.innerHTML = "Total notices: " + count;

    if (count > 3) {
        society_name.style.color = "red";
    }

});

//task 2

let category = document.getElementById("category");

let borderColor = "orange";

// Change border color when category changes
category.onchange = function () {

    if (category.value === "Maintenance") {
        borderColor = "orange";
    } else if (category.value === "Event") {
        borderColor = "green";
    } else if (category.value === "Security") {
        borderColor = "red";
    }
};

addBtn.addEventListener("click", function () {

    let text = document.getElementById("newNotice").value;

    let li = document.createElement("li");

    li.innerHTML = text;

    li.style.borderLeft = "5px solid " + borderColor;

    noticeList.appendChild(li);

    count = count + 1;
    nc.innerHTML = "Total notices: " + count;

    if (count > 3) {
        society_name.style.color = "red";
    }

});

//task 3

let newNotice2 = document.getElementById("newNotice2");
let charCount = document.getElementById("charCount");


function addNotice() {
    let text = newNotice2.value;

    if (text.trim() === "") {
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = text;

    li.style.borderLeft = "5px solid " + borderColor;

    noticeList.appendChild(li);

    count = count + 1;
    nc.innerHTML = "Total notices: " + count;

    if (count > 3) {
        society_name.style.color = "red";
    }

    newNotice2.value = "";
    charCount.innerHTML = "0";
}

addBtn.addEventListener("click", addNotice);

// Listen for keyboard input
newNotice2.addEventListener("keyup", function (event) {

    if (event.key === "Enter") {
        addNotice();
    } else {
        charCount.innerHTML = event.target.value.length;
    }

});

//task 4

let clearBtn = document.getElementById("clearBtn");

function addNotice() {

    let text = newNotice2.value;

    // Check for empty or space-only text
    if (text.trim() === "") {
        alert("Write a notice first");
        return;
    }

    // Create a new notice
    let li = document.createElement("li");
    li.textContent = text;

    // Apply selected category border color
    li.style.borderLeft = "5px solid " + borderColor;

    // Add notice to the list
    noticeList.appendChild(li);

    // Increase notice count
    count = count + 1;
    nc.innerHTML = "Total notices: " + count;

    // Turn heading red when count is above 3
    if (count > 3) {
        society_name.style.color = "red";
    }

    // Clear input and character counter
    newNotice2.value = "";
    charCount.innerHTML = "0";
}

// Add notice using button
addBtn.addEventListener("click", addNotice);

// Add notice when Enter is pressed
newNotice2.addEventListener("keyup", function(event) {

    if (event.key === "Enter") {
        addNotice();
    } else {
        charCount.innerHTML = event.target.value.length;
    }

});

// Clear all notices using onclick
clearBtn.onclick = function() {

    noticeList.innerHTML = "";

    count = 0;
    nc.innerHTML = "Total notices: 0";

    society_name.style.color = "";

    newNotice2.value = "";
    charCount.innerHTML = "0";
};
