/* Atomy store pages in the Kinsppl look. Plain JavaScript, no build step.
   Names, sizes and prices come from each product's page on ca.atomy.com (checked Dec 21, 2026).
   Buying happens on Atomy's own site: the main button opens the product there. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = (n) => "$" + n.toFixed(2);
  const IMG = "https://image.atomy.com/CA/goods/";
  const SIZE = "?h=1360&w=1360";
  const ATOMY = "https://ca.atomy.com/product/";

  const PRODUCTS = [
    { id: "C00973", name: "Cafe Arabica", size: "12.1g x 50 packets", price: 21, member: 18, cat: "Food", popular: true,
      img: "C00973/org/400/241217000033400.jpg",
      about: "Instant coffee mix made with Arabica coffee beans and natural milk casein. One packet makes one cup with hot water." },
    { id: "C00505", name: "Toothpaste", size: "200g x 5 tubes", price: 29, member: 25, cat: "Personal Care", popular: true,
      img: "C00505/org/775/241219000033775.jpg",
      about: "Atomy's everyday toothpaste in a family pack of five large tubes." },
    { id: "C00178", name: "100% Pure Spirulina", size: "120 capsules", price: 30, member: 26, cat: "Health", popular: true,
      img: "C00178/org/646/261113000056646.png",
      about: "Spirulina, a blue-green algae, in easy capsules. Follow the label for how many to take each day." },
    { id: "C00400", name: "Lip Glow", size: "3.3g", price: 16, member: 14, cat: "Beauty", popular: true,
      img: "C00400/org/941/241216000032941.jpg",
      about: "A tinted lip balm with SPF 15 that adds soft colour and shine while it keeps lips moist." },
    { id: "C01883", name: "Scratch Free Scrubber", size: "4 packs", price: 7, member: 6, cat: "Home",
      img: "C01883/org/959/250328000038959.jpg",
      about: "Kitchen scrubbers that clean pots and dishes without scratching them." },
    { id: "C00305", name: "Foam Cleanser", size: "150ml", price: 16, member: 14, cat: "Beauty", popular: true,
      img: "C00305/org/953/241216000032953.jpg",
      about: "A face wash that turns into a rich foam to clean skin every morning and night." },
    { id: "C00510", name: "Toothbrush", size: "8 brushes", price: 15, member: 13, cat: "Personal Care",
      img: "C00510/org/978/241216000032978.jpg",
      about: "Soft toothbrushes in a pack of eight, enough for the whole family." },
    { id: "C00861", name: "Liquid Detergent", size: "67.43 fl oz", price: 21, member: 18, cat: "Home",
      img: "C00861/org/861/thumb_55afff76-e513-4696-bbd4-2378356f4dc9.jpg",
      about: "Liquid laundry detergent in a large bottle for everyday washing." },
    { id: "C00636", name: "Root Vital Hair Shampoo", size: "500ml", price: 29, member: 25, cat: "Personal Care",
      img: "C00636/org/148/250228000037148.jpg",
      about: "A scalp care shampoo from Atomy's Root Vital line, made to clean the scalp and care for hair from the roots." },
    { id: "C90173", name: "Eye Lutein", size: "90 softgels", price: 44, member: 38, cat: "Health", soldOut: true,
      img: "C90173/org/923/241219000033923.jpg",
      about: "Lutein softgels for eye health. Follow the label for how many to take each day." },
  ];
  const photo = (p) => IMG + p.img + SIZE;
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const page = document.body.dataset.page;

  if (page === "store") {
    const grid = $("#grid");
    grid.innerHTML = PRODUCTS.map((p) => `<a class="p-card" href="product.html?id=${p.id}" data-cat="${p.cat}"><div class="p-art"><img src="${photo(p)}" alt="" loading="lazy"></div><span class="p-name">${p.name}</span><span class="p-price">${money(p.price)}</span><span class="p-coins">${p.soldOut ? "Sold out" : "Members " + money(p.member)}</span></a>`).join("");
    $("#popular").innerHTML = PRODUCTS.filter((p) => p.popular).map((p) => `<a class="st-pop-card" role="listitem" href="product.html?id=${p.id}"><img src="${photo(p)}" alt="" loading="lazy"><span class="st-pop-text"><span class="glass-pill small">${p.cat}</span><b>${p.name}</b><span>${money(p.price)}</span></span></a>`).join("");
    const count = $("#count");
    $$("#filters .lit-pill").forEach((btn) => btn.addEventListener("click", () => {
      $$("#filters .lit-pill").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const cat = btn.dataset.cat;
      let shown = 0;
      $$(".p-card", grid).forEach((c) => { c.hidden = cat !== "All" && c.dataset.cat !== cat; if (!c.hidden) shown++; });
      count.textContent = shown + (shown === 1 ? " item" : " items");
      $("#list-title").textContent = cat === "All" ? "All items" : cat;
      $("#popular-block").hidden = cat !== "All";
    }));
    count.textContent = PRODUCTS.length + " items";
  }

  if (page === "product") {
    const p = byId(new URLSearchParams(location.search).get("id")) || PRODUCTS[0];
    document.title = p.name + " · Atomy";
    $("#name").textContent = p.name;
    $("#kind").textContent = "Atomy · " + p.cat;
    $("#size").textContent = p.size;
    $("#price").textContent = money(p.price);
    $("#member").textContent = "Members pay " + money(p.member);
    $("#about").textContent = p.about;
    $("#code").textContent = "Product number " + p.id;
    const main = $("#photo");
    main.src = photo(p);
    main.alt = p.name;
    $("#bar-price").textContent = money(p.price);
    $("#bar-sub").textContent = p.soldOut ? "Sold out for now" : "Members " + money(p.member);
    const buy = $("#buy");
    buy.href = ATOMY + p.id;
    buy.textContent = p.soldOut ? "Get restock alert" : "Buy on Atomy";
  }
})();
