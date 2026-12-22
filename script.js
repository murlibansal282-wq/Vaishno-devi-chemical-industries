function enquire(productName){
    let phone="919411410336";
    let message="hello,i want to enquire about"
    +productName
    +".please share price and details.";
    let url="https://wa.me/" + phone
    +"?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}

function searchProducts() {
    console.log("Search function is working");
    let searchValue =
   document.getElementById("productSearch").value.toLowerCase();
    let products =
    document.querySelectorAll(" .product-card");
    
    products.forEach(function(product){let name = product.querySelector("h3").textContent.toLowerCase();

        if(name.includes(searchValue)) {
            product.style.display="";
        }else{
            product.style.display="none";
        }
    });
} 
function toggleMenu() {
    let navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");
}