alert("welcome to order page , we are happy to take your order! ");
let selectedproduct;
let selectedquantity;
let totalprice;
function startorder(){
    let products=["casio watch","rolex watch","G-shock watch","apple smart watch"];
    let prices=[600,800,1200,4000];
    let message="choose a product:\n";
    for (var i = 0; i < products.length; i++) {
        message += i + " - " + products[i] + " (" + prices[i] + " EGP)\n";

    

}
var choice=parseInt(prompt(message));
var quantity = parseInt(prompt("enter quantity"));
selectedproduct= products[choice];
selectedquantity=quantity;
totalprice=prices[choice]*quantity;


document.getElementById("result").innerHTML =
        "<strong>Order Summary</strong><br><br>" +
        "Product: " + selectedproduct + "<br>" +
        "Quantity: " + selectedquantity + "<br>" +
        "Total Price: " + totalprice + " EGP";
document.getElementById("customerform").style.display="block";
}
function confirmorder() {
    let name=document.getElementById("name").Value;
    let phone=document.getElementById("phone").Value;
    let address=document.getElementById("address").Value;
    document.getElementById("finalmessage").innerHTML="<h4> order confirmed</h4>"+"<br><br>"+"product"+selectedproduct+"<br>"+"quantity"+ selectedquantity+"<br>"+"total"+totalprice+"EGP<br><br>";
    document.getElementById("customerform").style.display="none";

}
