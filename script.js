const menuGrid = document.getElementById("menuGrid");
const filters = document.querySelectorAll(".filter");
const search = document.getElementById("menuSearch");
const cart = document.getElementById("cart");
const backdrop = document.getElementById("backdrop");
const cartFab = document.getElementById("cartFab");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const whatsappOrder = document.getElementById("whatsappOrder");

let activeFilter = "all";
let basket = [];

function renderMenu(){
  const q = search.value.trim().toLowerCase();
  document.querySelectorAll(".dish").forEach(card=>{
    const cat = card.dataset.cat;
    const name = card.dataset.name;
    const matchFilter = activeFilter === "all" || cat === activeFilter;
    const matchSearch = !q || name.includes(q);
    card.style.display = matchFilter && matchSearch ? "" : "none";
  });
}
filters.forEach(btn=>{
  btn.addEventListener("click",()=>{
    filters.forEach(x=>x.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderMenu();
  });
});
search.addEventListener("input", renderMenu);

document.querySelectorAll(".add").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const item = btn.dataset.item;
    const price = Number(btn.dataset.price);
    const found = basket.find(x=>x.item===item);
    if(found) found.qty++;
    else basket.push({item, price, qty:1});
    renderCart();
    openCart();
  });
});

function renderCart(){
  const totalQty = basket.reduce((a,x)=>a+x.qty,0);
  const total = basket.reduce((a,x)=>a+x.price*x.qty,0);
  cartCount.textContent = totalQty;
  cartTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
  if(!basket.length){
    cartItems.innerHTML = `<p class="empty">Your basket is empty.<br>Pick something delicious from the menu.</p>`;
    return;
  }
  cartItems.innerHTML = basket.map((x,i)=>`
    <div class="cart-line">
      <div><strong>${x.item}</strong><small>₹${x.price} each</small>
        <div class="qty">
          <button onclick="changeQty(${i},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${i},1)">+</button>
        </div>
      </div>
      <strong>₹${(x.price*x.qty).toLocaleString("en-IN")}</strong>
    </div>`).join("");
}
window.changeQty = (i, delta)=>{
  basket[i].qty += delta;
  if(basket[i].qty<=0) basket.splice(i,1);
  renderCart();
};

function openCart(){cart.classList.add("open");backdrop.classList.add("show")}
function hideCart(){cart.classList.remove("open");backdrop.classList.remove("show")}
cartFab.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
backdrop.addEventListener("click", hideCart);

whatsappOrder.addEventListener("click",()=>{
  if(!basket.length){alert("Please add at least one item to your order.");return;}
  const lines = basket.map(x=>`• ${x.item} × ${x.qty} = ₹${x.price*x.qty}`).join("\n");
  const total = basket.reduce((a,x)=>a+x.price*x.qty,0);
  const msg = `Hello House of Taste Wardha!%0A%0AI'd like to order:%0A${encodeURIComponent(lines)}%0A%0AEstimated total: ₹${total}%0A%0APlease confirm availability and pickup/delivery details.`;
  window.open(`https://wa.me/919853602876?text=${msg}`,"_blank");
});

document.querySelectorAll(".gallery-item").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const img = btn.querySelector("img");
    document.getElementById("lightboxImg").src = img.src;
    document.getElementById("lightboxImg").alt = img.alt;
    document.getElementById("lightbox").classList.add("show");
  });
});
document.getElementById("lightboxClose").addEventListener("click",()=>document.getElementById("lightbox").classList.remove("show"));
document.getElementById("lightbox").addEventListener("click",e=>{
  if(e.target.id==="lightbox") e.currentTarget.classList.remove("show");
});

document.querySelector(".menu-toggle").addEventListener("click",()=>{
  const nav = document.querySelector(".nav-links");
  nav.style.display = nav.style.display==="flex" ? "" : "flex";
  nav.style.position="absolute";nav.style.top="78px";nav.style.left="0";nav.style.right="0";
  nav.style.background="var(--paper)";nav.style.padding="20px";nav.style.flexDirection="column";nav.style.borderBottom="1px solid var(--line)";
});
document.getElementById("year").textContent = new Date().getFullYear();
