let cart = [];
let total = 0;
let currentProduct = {};

// LOGIN
function loginUser() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
        document.getElementById("error-msg").innerText = "Fill all fields!";
    } else {
        $.mobile.changePage("#home");
    }
}

// SET PRODUCT
function setProduct(name, price, img) {
    currentProduct = { name, price, img };

    document.getElementById("detail-name").innerText = name;
    document.getElementById("detail-price").innerText = "₹" + price;
    document.getElementById("detail-img").src = img;
    document.getElementById("detail-desc").innerText =
        "High quality " + name;
}

// ADD TO CART
function addToCart() {
    cart.push(currentProduct);
    total += currentProduct.price;

    alert("Added to cart!");
}

// SHOW CART
$(document).on("pageshow", "#cart", function () {
    let list = $("#cart-list");
    list.empty();

    cart.forEach(item => {
        list.append("<li>" + item.name + " - ₹" + item.price + "</li>");
    });

    list.listview("refresh");
    $("#total").text("Total: ₹" + total);
});