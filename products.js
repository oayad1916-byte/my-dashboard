const productsContainer = document.getElementById("products-container");
let html = "";
const loading = `<div class="loading">
    <h1>loading...</h1>
</div>`;
productsContainer.innerHTML = loading;

setTimeout(() => {
fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((products) => {
        products.forEach((product) => {
            html += `
            <div class="card">
            <img src="${product.image}" alt= "product">
            <h3>${product.title.slice(0, 20)}</h3>
            <p>${product.price}$</p>
            <p>${product.category}</p>
            <p>⭐ ${product.rating.rate}</p>
            <a href="javascript:void(0)" class="add-to-cart"><i  class="fa-solid fa-cart-plus"></i></a>
            </div>
            `;
        });
        productsContainer.innerHTML = html;
        const cartIcons = document.querySelectorAll(".add-to-cart");

        cartIcons.forEach((icon) => {
            icon.addEventListener("click", function () {
                const cart = this.querySelector("i");

                cart.classList.toggle("fa-cart-plus");
                cart.classList.toggle("fa-cart-arrow-down");

                console.log("ok");
            });
        });
    });
    
}, 1000)