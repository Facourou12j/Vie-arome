const products = [
    {name:"Lavande", price:10, img:"images/oil1.png"},
    {name:"Menthe", price:12, img:"images/oil2.png"},
    {name:"Tea Tree", price:15, img:"images/oil3.png"}
];

let cart = [];

function renderProducts(){
    const container = document.getElementById("products");

    products.forEach(p => {
        const div = document.createElement("div");
        div.className = "product";

        div.innerHTML = `
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>${p.price}€</p>
            <button onclick="addToCart('${p.name}', ${p.price})">Ajouter</button>
        `;

        container.appendChild(div);
    });
}

function addToCart(name, price){
    cart.push({name, price});
    renderCart();
}

function renderCart(){
    const list = document.getElementById("cart-items");
    list.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.name + " - " + item.price + "€";
        list.appendChild(li);
        total += item.price;
    });

    document.getElementById("total").textContent = total;
}

function openPayment(){
    if(cart.length === 0){
        alert("Panier vide");
        return;
    }

    document.getElementById("paymentModal").style.display = "flex";
}

function confirmPayment(){
    alert("Paiement réussi ✅");
    cart = [];
    renderCart();
    document.getElementById("paymentModal").style.display = "none";
}

renderProducts();