let cart = [];

function addToCart(name, price){

cart.push({
name,
price
});

document.getElementById("cart-count").innerText = cart.length;

alert(name + " Added To Cart");

}

function placeOrder(){

alert("Order Placed Successfully!");

window.location.href = "index.html";

}