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
function sendEnquiry(event) {
    event.preventDefault();
    const Name = document.getElementById("CustomerName").value;
    const mobile = document.getElementById("CustomerMobile").value;
    const chemical = document.getElementById("ChemicalName").value;
    const quantity = document.getElementById("Quantity").value;
    const message = document.getElementById("Message").value;
    const text =
    'New Customer Enquiry

  Name: ${Name}
  Mobile: ${mobile}
  Chemical: ${chemical}
  Quantity: ${quantity}
  Message: ${message}';
  
    let Url = "https://wa.me/919411410336?text=" + encodeURIComponent(919411410336);

    window.location.assign= Url;
}


