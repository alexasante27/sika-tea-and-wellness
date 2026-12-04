// Product catalogue. To use real photos, add an `image` path to any product,
// e.g. image: "images/mug.jpg" — otherwise a coloured placeholder is shown.

// The product list, shared by both pages.
// Put a photo for each product in the images/ folder, named as in "image".
const PRODUCTS = [
    { id: 1, name: "Ceylon Black Tea, 500g", category: "Loose Leaf", price: 75, image: "ceylon-black-tea.jpg", desc: "Bold, malty and full-bodied, a classic morning cup." },
    { id: 2, name: "Ceramic Tea Mug Set (4)", category: "Gifts & Accessories", price: 180, image: "ceramic-mug-set.jpg", desc: "Four matching glazed mugs." },
    { id: 3, name: "Ceremonial Matcha, 30g", category: "Wellness", price: 180, image: "ceremonial-matcha.jpg", desc: "Stone-ground green tea powder, smooth and rich." },
    { id: 4, name: "Earl Grey Black Tea, 40g", category: "Loose Leaf", price: 80, image: "earl-grey-tea.jpg", desc: "Black tea scented with bergamot, citrusy and fragrant." },
    { id: 5, name: "Glass Teapot with Infuser, 800ml", category: "Gifts & Accessories", price: 300, image: "glass-teapot.jpg", desc: "Heat-resistant glass with a removable steel infuser." },
    { id: 6, name: "Green Tea, 90g", category: "Loose Leaf", price: 85, image: "green-tea.jpg", desc: "Light and floral, scented with jasmine blossoms." },
    { id: 7, name: "Hibiscus & Ginger (Sobolo) Tea, 50g", category: "Herbal Blends", price: 55, image: "hibiscus-ginger-tea.jpg", desc: "Ruby-red and tangy with ginger and cloves, good hot or iced." },
    { id: 8, name: "Masala Chai Spiced Black Tea, 100g", category: "Loose Leaf", price: 90, image: "masala-chai-tea.jpg", desc: "Black tea with cinnamon, cardamom, ginger and cloves, lovely with milk." },
    { id: 9, name: "Moringa & Lemongrass Tea, 50g", category: "Herbal Blends", price: 60, image: "moringa-lemongrass-tea.jpg", desc: "Fresh, citrusy and caffeine-free." },
    { id: 10, name: "Peppermint & Chamomile Tea, 50g", category: "Herbal Blends", price: 55, image: "peppermint-chamomile-tea.jpg", desc: "Cool, soft and floral, naturally caffeine-free." },
    { id: 11, name: "Raw Forest Honey, 250g", category: "Wellness", price: 95, image: "raw-forest-honey.jpg", desc: "Golden and unprocessed, lovely stirred into tea." },
    { id: 12, name: "Raw Shea Butter, 200g", category: "Wellness", price: 70, image: "raw-shea-butter.jpg", desc: "Creamy and unrefined, for skin and hair." },
    { id: 13, name: "Rooibos Tea, 100g", category: "Herbal Blends", price: 70, image: "rooibos-tea.jpg", desc: "Smooth, naturally sweet red bush tea, caffeine-free." },
    { id: 14, name: "Tea Lover's Gift Box", category: "Gifts & Accessories", price: 350, image: "tea-gift-box.jpg", desc: "Three teas, a jar of honey and two ceramic mugs." },
    { id: 15, name: "Stainless Steel Tea Infuser", category: "Gifts & Accessories", price: 45, image: "tea-infuser.jpg", desc: "Fine-mesh infuser for brewing loose leaf by the cup." }
];

const BESTSELLERS = [5, 6, 9, 15]; // product ids shown on the home page

const money = n => "GH₵ " + n;

// One product card, used by both the home page and the shop page
function cardHTML(p) {
    return `<article class="card">
    <div class="thumb"><img src="images/${p.image}" alt="${p.name}" onerror="this.remove()"></div>
    <div class="card-body">
      <p class="cat">${p.category}</p>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="row"><strong>${money(p.price)}</strong><button class="btn small" data-add="${p.id}">Add to cart</button></div>
    </div>
  </article>`;
}