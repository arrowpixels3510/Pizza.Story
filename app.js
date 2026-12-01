(() => {
  "use strict";
  const phone = "918000024604";
  const menu = [
    {name:"Spicy Marinara",price:499,desc:"Spicy marinara sauce and basil. A bold, simple classic."},
    {name:"Classic Margherita",price:640,desc:"Marinara, basil, mozzarella, buffalo mozzarella and parmesan."},
    {name:"Veggie Garden",price:699,desc:"Marinara, bell peppers, broccoli, red onion, black olives and basil."},
    {name:"Sun Margherita",price:699,desc:"Marinara, basil and sun-dried tomatoes with a blend of cheeses."},
    {name:"Indian Spice",price:699,desc:"Seasoned paneer, bell peppers, jalapeños, red paprika and red onion."},
    {name:"Wild Veggies",price:699,desc:"Spicy marinara, red onion, jalapeños, black olives and sun-dried tomatoes."},
    {name:"Corn Fest",price:699,desc:"Marinara, basil, baby corn, sweet corn, cherry tomatoes and red onion."},
    {name:"Hot Spot Veg",price:699,desc:"Spicy marinara, red paprika, jalapeños and bell peppers."},
    {name:"Hawaiian Delight",price:880,desc:"Marinara, basil, jalapeño, sweet corn and pineapple."},
    {name:"Quattro Formaggi",price:880,desc:"A four-cheese selection. Ask the team about today's cheese combination."},
    {name:"Classic Pesto Burrata",price:880,desc:"Pesto, zucchini, basil and a blend of cheeses finished with burrata."},
    {name:"Funghi Burrata",price:880,desc:"Marinara, basil, mushroom, baby corn and black olives with burrata."},
    {name:"Cremosa Veggies",price:880,desc:"Creamy marinara, bell peppers, broccoli, zucchini and red onion."},
    {name:"Pizza Story Special",price:999,desc:"Spicy marinara, basil, bell peppers, red onion, zucchini, red paprika and jalapeño."}
  ];
  const money = n => Math.round(n).toLocaleString("en-IN");
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const header = document.querySelector(".site-header");
  const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, {passive:true}); onScroll();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open"); toggle?.setAttribute("aria-expanded","false");
  }));

  // Pizza menu, crust selector, cart and WhatsApp order enquiry.
  const grid = document.getElementById("pizza-grid");
  if (grid) {
    let cart = [];
    let category = "pizza";
    const tabs = [...document.querySelectorAll(".menu-tab")];
    const note = document.getElementById("category-note");
    const title = document.getElementById("category-title");
    const search = document.getElementById("menu-search");
    const cartDrawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-backdrop");
    const openCart = document.getElementById("open-cart");
    const closeCart = document.getElementById("close-cart");

    const renderMenu = () => {
      const q = (search?.value || "").trim().toLowerCase();
      const items = menu.filter(item => item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q));
      grid.innerHTML = items.length ? items.map(item => {
        const index = menu.indexOf(item);
        return `<article class="pizza-item"><div class="pizza-item-top"><div><h3>${item.name}</h3></div><span class="pizza-price">₹${money(item.price)}</span></div><p>${item.desc}</p><div class="pizza-item-bottom"><span class="veg-mark">● VEGETARIAN</span><button class="add-button" data-add="${index}">ADD +</button></div></article>`;
      }).join("") : `<p class="empty-cart">No pizzas match that search. Try another name.</p>`;
    };
    const updateCart = () => {
      const count = cart.reduce((sum,item) => sum + item.qty,0);
      const subtotal = cart.reduce((sum,item) => sum + item.price * item.qty,0);
      const gst = subtotal * .06;
      const total = subtotal + gst;
      document.getElementById("cart-count").textContent = count;
      document.getElementById("cart-total").textContent = money(total);
      document.getElementById("cart-subtotal").textContent = money(subtotal);
      document.getElementById("cart-gst").textContent = money(gst);
      document.getElementById("cart-grand-total").textContent = money(total);
      const itemsEl = document.getElementById("cart-items");
      itemsEl.innerHTML = cart.length ? cart.map((item,i) => `<div class="cart-row"><div><h4>${item.name}</h4><small>${item.crust} · 12-inch</small></div><div class="cart-row-right"><strong>₹${money(item.price * item.qty)}</strong><div class="quantity-controls"><button data-qty="${i}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${i}" data-change="1" aria-label="Increase quantity">+</button></div></div></div>`).join("") : `<p class="empty-cart">Your bag is waiting for its first pizza.</p>`;
    };
    const showCart = () => { cartDrawer.classList.add("open");cartDrawer.setAttribute("aria-hidden","false");backdrop.hidden=false;document.body.style.overflow="hidden"; };
    const hideCart = () => { cartDrawer.classList.remove("open");cartDrawer.setAttribute("aria-hidden","true");backdrop.hidden=true;document.body.style.overflow=""; };
    grid.addEventListener("click", e => {
      const btn=e.target.closest("[data-add]"); if(!btn)return;
      const item=menu[Number(btn.dataset.add)];
      const crust=window.prompt("Choose your 12-inch crust:\nType N for Neapolitan hand-stretched\nType R for Romano thin","N");
      if(crust===null)return;
      const normalized=crust.trim().toLowerCase();
      if(!["n","neapolitan","r","romano"].includes(normalized)){window.alert("Please choose N for Neapolitan or R for Romano.");return;}
      const crustName=["n","neapolitan"].includes(normalized)?"Neapolitan hand-stretched":"Romano thin";
      const existing=cart.find(x=>x.name===item.name&&x.crust===crustName);
      if(existing)existing.qty++;else cart.push({...item,crust:crustName,qty:1});
      updateCart(); showCart();
    });
    document.getElementById("cart-items").addEventListener("click",e=>{
      const btn=e.target.closest("[data-qty]");if(!btn)return;
      const i=Number(btn.dataset.qty);cart[i].qty+=Number(btn.dataset.change);
      if(cart[i].qty<=0)cart.splice(i,1);updateCart();
    });
    openCart?.addEventListener("click",showCart);closeCart?.addEventListener("click",hideCart);backdrop?.addEventListener("click",hideCart);
    document.addEventListener("keydown",e=>{if(e.key==="Escape")hideCart();});
    search?.addEventListener("input",renderMenu);
    tabs.forEach(tab=>tab.addEventListener("click",()=>{
      tabs.forEach(t=>{t.classList.remove("selected");t.setAttribute("aria-selected","false");});
      tab.classList.add("selected");tab.setAttribute("aria-selected","true");category=tab.dataset.category;
      if(category==="pizza"){grid.hidden=false;note.hidden=true;title.innerHTML='The <em>pizza collection.</em>';renderMenu();}
      else {grid.hidden=true;note.hidden=false;document.getElementById("category-note-title").textContent=tab.textContent.trim();title.innerHTML=`Explore <em>${tab.textContent.trim()}.</em>`;}
    }));
    document.getElementById("whatsapp-order").addEventListener("click",()=>{
      if(!cart.length){window.alert("Add a pizza to your bag first.");return;}
      const subtotal=cart.reduce((s,x)=>s+x.price*x.qty,0),gst=subtotal*.06,total=subtotal+gst;
      const lines=cart.map(x=>`• ${x.name} (${x.crust}, 12-inch) × ${x.qty} — ₹${money(x.price*x.qty)}`).join("\n");
      const msg=`Hello StoneFire Pizza Story! I'd like to enquire about this order:\n\n${lines}\n\nSubtotal: ₹${money(subtotal)}\nGST (6%): ₹${money(gst)}\nEstimated total: ₹${money(total)}\n\nPlease confirm availability, final amount and pickup/delivery options.`;
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
    });
    renderMenu();updateCart();
  }

  // Gallery lightbox.
  const lightbox=document.getElementById("lightbox");
  if(lightbox){
    const image=document.getElementById("lightbox-image");
    document.querySelectorAll(".gallery-tile").forEach(tile=>tile.addEventListener("click",()=>{
      image.src=tile.dataset.full;lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
    }));
    const close=()=>{lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");image.src="";document.body.style.overflow="";};
    document.getElementById("lightbox-close").addEventListener("click",close);
    lightbox.addEventListener("click",e=>{if(e.target===lightbox)close();});
    document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});
  }
})();