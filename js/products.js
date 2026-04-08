// ==============================
//  SHOPIFY — PRODUCTS DATABASE
// ==============================

var PRODUCTS = [
  // ---- MEN ----
  { id:1, name:"Classic Oxford Shirt", brand:"Zara Man", category:"men", price:1299, oldPrice:2199, discount:41, rating:4.5, reviews:128, badge:"sale", img:"images/p-men-shirt.jpg", tags:["men","shirts"] },
  { id:2, name:"Slim Fit Jeans - Indigo", brand:"Levi's", category:"men", price:2499, oldPrice:3999, discount:37, rating:4.7, reviews:246, badge:"hot", img:"images/p-men-jeans.jpg", tags:["men","jeans"] },
  { id:3, name:"Premium Polo T-Shirt", brand:"H&M", category:"men", price:799, oldPrice:1199, discount:33, rating:4.2, reviews:89, badge:"new", img:"images/p-men-polo.jpg", tags:["men","tshirts"] },
  { id:4, name:"Bomber Jacket - Olive", brand:"Mango Man", category:"men", price:3499, oldPrice:5499, discount:36, rating:4.8, reviews:312, badge:"sale", img:"images/p-men-jacket.jpg", tags:["men","jackets"] },
  { id:5, name:"Running Sneakers Pro", brand:"Nike", category:"men", price:4299, oldPrice:6499, discount:33, rating:4.9, reviews:512, badge:"hot", img:"images/p-men-shoes.jpg", tags:["men","footwear"] },

  // ---- WOMEN ----
  { id:6, name:"Floral Midi Dress", brand:"Zara", category:"women", price:1899, oldPrice:3299, discount:42, rating:4.8, reviews:423, badge:"new", img:"images/p-women-dress.jpg", tags:["women","dresses"] },
  { id:7, name:"Embroidered Kurti Set", brand:"W", category:"women", price:1299, oldPrice:1999, discount:35, rating:4.6, reviews:197, badge:"sale", img:"images/p-women-kurti.jpg", tags:["women","ethnic"] },
  { id:8, name:"High-Waist Palazzo Set", brand:"Mango", category:"women", price:2299, oldPrice:3499, discount:34, rating:4.5, reviews:143, badge:"hot", img:"images/p-women-coord.jpg", tags:["women","bottomwear"] },
  { id:9, name:"Satin Wrap Blouse", brand:"H&M", category:"women", price:999, oldPrice:1699, discount:41, rating:4.3, reviews:76, badge:"new", img:"images/p-women-blouse.jpg", tags:["women","tops"] },
  { id:10, name:"Block Heel Sandals", brand:"Aldo", category:"women", price:2799, oldPrice:4199, discount:33, rating:4.7, reviews:289, badge:"hot", img:"images/p-women-heels.jpg", tags:["women","footwear"] },

  // ---- BEAUTY ----
  { id:11, name:"Matte Velvet Lipstick", brand:"Lakme", category:"beauty", price:349, oldPrice:549, discount:36, rating:4.6, reviews:867, badge:"hot", img:"images/p-beauty-lipstick.jpg", tags:["beauty","lips","makeup"] },
  { id:12, name:"Foundation SPF 30+", brand:"MAC", category:"beauty", price:1899, oldPrice:2800, discount:32, rating:4.8, reviews:354, badge:"sale", img:"images/p-beauty-foundation.jpg", tags:["beauty","face","makeup"] },
  { id:13, name:"Rose Glow Serum 30ml", brand:"Minimalist", category:"beauty", price:599, oldPrice:999, discount:40, rating:4.9, reviews:1023, badge:"hot", img:"images/p-skincare-serum.jpg", tags:["beauty","skincare","face"] },
  { id:14, name:"Vitamin C Moisturizer", brand:"Plum", category:"beauty", price:449, oldPrice:699, discount:35, rating:4.7, reviews:521, badge:"new", img:"images/p-skincare-moisturizer.jpg", tags:["beauty","skincare","face"] },
  { id:15, name:"12-Piece Brush Set", brand:"Nykaa", category:"beauty", price:799, oldPrice:1299, discount:38, rating:4.5, reviews:233, badge:"sale", img:"images/p-beauty-brushes.jpg", tags:["beauty","tools","makeup"] },

  // ---- KIDS ----
  { id:16, name:"Dinosaur Print Tee", brand:"H&M Kids", category:"kids", price:399, oldPrice:699, discount:42, rating:4.8, reviews:145, badge:"new", img:"images/p-kids-tee.jpg", tags:["kids","boys","girls"] },
  { id:17, name:"Princess Frock - Pink", brand:"Chicco", category:"kids", price:899, oldPrice:1499, discount:40, rating:4.7, reviews:223, badge:"hot", img:"images/p-kids-frock.jpg", tags:["kids","girls"] },
  { id:18, name:"Cartoon Pajama Set", brand:"Mothercare", category:"kids", price:699, oldPrice:999, discount:30, rating:4.6, reviews:189, badge:"sale", img:"images/p-kids-pajama.jpg", tags:["kids","boys","girls"] },

  // ---- ELECTRONICS ----
  { id:19, name:"Wireless Earbuds Pro", brand:"boAt", category:"electronics", price:2499, oldPrice:4999, discount:50, rating:4.7, reviews:1234, badge:"hot", img:"images/p-elec-earbuds.jpg", tags:["electronics","audio"] },
  { id:20, name:"Smart Watch Series 5", brand:"Fire-Boltt", category:"electronics", price:3299, oldPrice:5999, discount:45, rating:4.5, reviews:678, badge:"sale", img:"images/p-elec-watch.jpg", tags:["electronics","wearables"] },
];

var NEW_ARRIVALS = [
  { id:21, name:"Tie-Dye Co-ord Set", brand:"Zara", category:"women", price:2999, oldPrice:4299, discount:30, rating:4.9, reviews:43, badge:"new", img:"images/p-women-coord.jpg", tags:["women","tops","bottomwear"] },
  { id:22, name:"Oversized Hoodie - Black", brand:"H&M", category:"men", price:1699, oldPrice:2699, discount:37, rating:4.7, reviews:67, badge:"new", img:"images/p-men-hoodie.jpg", tags:["men","tshirts"] },
  { id:23, name:"Hyaluronic Acid Toner", brand:"Dot & Key", category:"beauty", price:499, oldPrice:799, discount:37, rating:4.8, reviews:28, badge:"new", img:"images/p-skincare-toner.jpg", tags:["beauty","skincare","face"] },
  { id:24, name:"Pastel Dungaree Set", brand:"Chicco", category:"kids", price:1199, oldPrice:1799, discount:33, rating:4.9, reviews:19, badge:"new", img:"images/p-kids-dungaree.jpg", tags:["kids","girls","boys"] },
  { id:25, name:"Floral Perfume 100ml", brand:"Engage", category:"beauty", price:599, oldPrice:899, discount:33, rating:4.6, reviews:134, badge:"new", img:"images/p-beauty-perfume.jpg", tags:["beauty","fragrance"] },
  { id:26, name:"Linen Trousers - Beige", brand:"Mango Man", category:"men", price:1899, oldPrice:2999, discount:36, rating:4.5, reviews:51, badge:"new", img:"images/p-men-trousers.jpg", tags:["men","jeans"] },
  { id:27, name:"Strappy Heels - Nude", brand:"Steve Madden", category:"women", price:3299, oldPrice:4999, discount:34, rating:4.7, reviews:83, badge:"new", img:"images/p-women-heels.jpg", tags:["women","footwear"] },
  { id:28, name:"Retinol Night Cream", brand:"Minimalist", category:"beauty", price:699, oldPrice:999, discount:30, rating:4.8, reviews:92, badge:"new", img:"images/p-skincare-nightcream.jpg", tags:["beauty","skincare","face"] },
];

function getProductsByCategory(cat) {
  return PRODUCTS.filter(p => p.category === cat);
}

// Make accessible globally
window.PRODUCTS = PRODUCTS;
window.NEW_ARRIVALS = NEW_ARRIVALS;
