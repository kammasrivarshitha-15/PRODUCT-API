let allProducts = [];

fetch("https://dummyjson.com/products")
.then(res => res.json())
.then(data => {
    allProducts = data.products;
    displayProducts(allProducts);
});

function displayProducts(products){
    let output = "";

    products.forEach(p => {
        output += `
        <div class="card" onclick="openProduct(${p.id})">
            <img src="${p.thumbnail}">
            <h3>${p.title}</h3>
            <p>₹${p.price}</p>
        </div>
        `;
    });

    document.getElementById("products").innerHTML = output;
}

function openProduct(id){
    window.location.href = "product.html?id=" + id;
}

document.getElementById("search").addEventListener("keyup", function(){

    let value = this.value.toLowerCase();

    let filtered = allProducts.filter(product =>
        product.title.toLowerCase().includes(value)
    );

    displayProducts(filtered);
});