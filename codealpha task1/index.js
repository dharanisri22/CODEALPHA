// Initialize total price
let total = 0;

// Get cart elements
const cartList = document.getElementById("cart");
const totalDisplay = document.getElementById("total");

// Function to add products to cart
function addToCart(name, price) {
    // Create a new list item for the cart
    let li = document.createElement("li");
    li.textContent = ${name} - ₹${price};
    cartList.appendChild(li);

    // Update total price
    total += price;
    totalDisplay.textContent = total;
}