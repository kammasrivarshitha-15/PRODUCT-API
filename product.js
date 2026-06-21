const id = new URLSearchParams(window.location.search).get("id");

fetch("https://dummyjson.com/products/" + id)
.then(res => res.json())
.then(p => {

  document.getElementById("details").innerHTML = `
    <h2>${p.title}</h2>
    <img src="${p.thumbnail}">
    <h3>₹${p.price}</h3>
    <p>${p.description}</p>
    <p><b>Brand:</b> ${p.brand}</p>
    <p><b>Category:</b> ${p.category}</p>
  `;
});