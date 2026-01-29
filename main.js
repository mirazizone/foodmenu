let cart = {};

function showMenu(id){
    document.querySelectorAll(".menu").forEach(m=>m.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function addItem(name,price){
    if(!cart[name]) cart[name]={qty:0,price};
    cart[name].qty++;
    updateCart();
}

function removeItem(name){
    cart[name].qty--;
    if(cart[name].qty<=0) delete cart[name];
    updateCart();
    renderOrder();
}

function updateCart(){
    let count=0,total=0;
    for(let i in cart){
        count+=cart[i].qty;
        total+=cart[i].qty*cart[i].price;
    }
    countEl=count;
    document.getElementById("count").innerText=count;
    document.getElementById("total").innerText=total;
}

function openModal(){
    document.getElementById("modal").style.display="flex";
    renderOrder();
}

function renderOrder(){
    const list=document.getElementById("orderList");
    list.innerHTML="";
    let total=0;
    for(let i in cart){
        const d=document.createElement("div");
        d.innerHTML=`${i} x${cart[i].qty} <button onclick="removeItem('${i}')">-</button>`;
        list.appendChild(d);
        total+=cart[i].qty*cart[i].price;
    }
    document.getElementById("modalTotal").innerText=total;
}

function confirmOrder(){
    const table=document.getElementById("table").value;
    if(!table) return alert("Stol raqamini kiriting");
    alert(`✅ Buyurtma qabul qilindi\nStol: ${table}`);
    cart={};
    updateCart();
    closeModal();
}

function callWaiter(){
    const table=document.getElementById("table").value || "noma’lum";
    alert(`🔔 Ofitsiant chaqirildi\nStol: ${table}`);
}

function closeModal(){
    document.getElementById("modal").style.display="none";
}
