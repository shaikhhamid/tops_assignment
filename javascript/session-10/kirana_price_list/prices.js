let defaultItems = [
    { name: "Toor Dal", price: 165, unit: "1 kg", stock: { shelf: 10, godown: 20 } },
    { name: "Sugar", price: 48, unit: "1 kg", stock: { shelf: 10, godown: 15 } },
    { name: "Atta", price: 420, unit: "5 kg", stock: { shelf: 3, godown: 10 } }
];

let items = [...defaultItems];

let pricelist = document.getElementById("priceList");

function buildCard({ name, unit, price, stock }) {
    let card = document.createElement("div");

    card.innerHTML = `
        <h2>${name}</h2>
        <p>Unit: ${unit}</p>
        <p>Price: ₹${price}</p>
        <p>Shelf Stock: ${stock.shelf}</p>
        <p>Godown Stock: ${stock.godown}</p>

        ${stock.shelf < 5
            ? '<span style="color: red; font-weight: bold;">Low stock</span>'
            : ''}

        <hr>
    `;

    return card;
}

function display() {
    pricelist.innerHTML = "";

    if (items.length === 0) {
        pricelist.innerHTML = "<p>No items left</p>";
        return;
    }

    for (let item of items) {
        let card = buildCard(item);
        pricelist.appendChild(card);
    }
}

function addItem(name, price, unit = "1 kg", shelf = 10) {

    let newItem = {
        name: name,
        price: price,
        unit: unit,
        stock: {
            shelf: shelf,
            godown: 0
        }
    };

    items = [...items, newItem];

    display();
}

function updatePrice(itemName, newPrice) {

    let updatedItems = [];

    for (let item of items) {

        if (item.name === itemName) {

            updatedItems.push({
                ...item,
                price: newPrice
            });

        } else {
            updatedItems.push(item);
        }
    }

    items = updatedItems;

    display();
}


addItem("Sugar", 48);
addItem("Atta", 420, "5 kg", 3);

updatePrice("Toor Dal", 170);

console.log("Updated Items:", items);
console.log("Default Items:", defaultItems);

display();

let basketTotal = (...prices) => {
    return prices.reduce((total, price) => total + price, 0);
};

let total = basketTotal(...items.slice(0, 3).map(item => item.price));

console.log(`Basket total: ₹${total}`);

let totalElement = document.getElementById("basket-total");

totalElement.textContent = `Basket total: ₹${total}`;
