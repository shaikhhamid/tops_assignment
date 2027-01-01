let defaultitems = [
    {
        name: "Toor Dal",
        unit: "1 kg",
        price: 165,
        stock: {
            shelf: 20,
            godown: 50
        }
    },
    {
        name: "Rice",
        unit: "1 kg",
        price: 60,
        stock: {
            shelf: 30,
            godown: 100
        }
    },
    {
        name: "Wheat Flour",
        unit: "1 kg",
        price: 45,
        stock: {
            shelf: 25,
            godown: 80
        }
    },
    {
        name: "Sugar",
        unit: "1 kg",
        price: 48,
        stock: {
            shelf: 15,
            godown: 60
        }
    },
    {
        name: "Cooking Oil",
        unit: "1 litre",
        price: 150,
        stock: {
            shelf: 18,
            godown: 40
        }
    },
    {
        name: "Salt",
        unit: "1 kg",
        price: 25,
        stock: {
            shelf: 35,
            godown: 90
        }
    }
];

const saveditems = localStorage.getItem("kiranaItems");

let items;

if (saveditems === null) {

    
    items = defaultitems;

    localStorage.setItem(
        "kiranaItems",
        JSON.stringify(items)
    );

} else {

    items = JSON.parse(saveditems);
}

let jsonview = document.getElementById("jsonView");

let pricelist = document.getElementById("priceList");

let additem = document.getElementById("additem");
let removelast = document.getElementById("removelast");

function saveitems() {
    localStorage.setItem("kiranaItems", JSON.stringify(items));
}

function display() {

    pricelist.innerHTML = "";

    jsonview.textContent = JSON.stringify(items, null, 2);

    if (items.length === 0) {
        pricelist.innerHTML = "<p>No items left</p>";
        return;
    }

    for (let item of items) {

        let card = document.createElement("div");
        card.className = "card";

        let name = document.createElement("h2");
        name.textContent = item.name;

        let unit = document.createElement("p");
        unit.textContent = item.unit;

        let price = document.createElement("strong");
        price.textContent = `₹${item.price}`;

        card.append(name, unit, price);

        pricelist.appendChild(card);
    }

}

additem.addEventListener("click", function() {
    let newitem = {
        name: "Sunflower Oil",
        unit: "1 L",
        price: 155,
        stock: {
            shelf: 20,
            godown: 50
        }
    };

    items.push(newitem);

    display();
});

removelast.addEventListener("click",function() {

    items.pop();

    display();
});

let removename = document.getElementById("removename");
let deleteitem = document.getElementById("deleteitem");
let message = document.getElementById("message");

deleteitem.addEventListener("click", function () {

    let searchname = removename.value.trim().toLowerCase();

    let index = -1;

    for (let i = 0; i < items.length; i++) {

        if (items[i].name.toLowerCase() === searchname) {
            index = i;
            break;
        }
    }

    if (index !== -1) {

        items.splice(index, 1);

        message.textContent = "Item deleted successfully";

        display();

    } else {

        message.textContent = "Item not found";
    }

    removename.value = "";

});


let stockform = document.getElementById("stockform");
let stockname = document.getElementById("stockname");
let shelfquantity = document.getElementById("shelfquantity");
let stockmessage = document.getElementById("stockmessage");

stockform.addEventListener("submit", function (event) {

    event.preventDefault();

    let searchname = stockname.value.trim().toLowerCase();

    let newshelf = Number(shelfquantity.value);

    let found = false;

    for (let item of items) {

        if (item.name.toLowerCase() === searchname) {

            item.stock.shelf = newshelf;

            found = true;

            break;
        }
    }

    if (found) {

        stockmessage.textContent = "Stock updated successfully";
        stockmessage.style.color = "green";

        display();

    } else {

        stockmessage.textContent = "Item not found";
        stockmessage.style.color = "red";
    }

    stockform.reset();

});

resetPrices.addEventListener("click", function () {

    // Delete only kiranaItems from localStorage
    localStorage.removeItem("kiranaItems");

    // Restore six default items
    items.length = 0;

    for (const item of defaultItems) {
        items.push({
            name: item.name,
            unit: item.unit,
            price: item.price,
            stock: {
                shelf: item.stock.shelf,
                godown: item.stock.godown
            }
        });
    }

});

saveitems();

display();
//saveitems();

message.textContent = "Prices reset successfully";
    message.style.color = "green";

