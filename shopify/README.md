# 🛍️ SHOPIFY — E-Commerce Website

A fully responsive, animated, beautiful e-commerce website built with HTML, CSS & JavaScript.

---

## 📁 FOLDER STRUCTURE

```
shopify/
├── index.html              ← Homepage
├── pages/
│   ├── login.html          ← Login & Sign Up
│   ├── cart.html           ← Shopping Cart
│   ├── checkout.html       ← Checkout (3-step)
│   ├── wishlist.html       ← Wishlist
│   ├── women.html          ← Women's Category
│   ├── men.html            ← Men's Category
│   ├── kids.html           ← Kids' Category
│   ├── beauty.html         ← Beauty & Skincare
│   ├── electronics.html    ← Electronics
│   └── home-decor.html     ← Home Decor
├── css/
│   ├── style.css           ← Main styles
│   ├── animations.css      ← Scroll & transition animations
│   ├── auth.css            ← Login/Signup page styles
│   ├── cart-page.css       ← Cart & Wishlist styles
│   ├── checkout.css        ← Checkout page styles
│   └── category.css        ← Category page styles
├── js/
│   ├── products.js         ← Product database
│   ├── cart.js             ← Cart, wishlist, localStorage logic
│   └── main.js             ← UI interactions, slider, animations
└── images/                 ← 📸 PUT YOUR IMAGES HERE (see list below)
```

---

## 🖼️ IMAGE LIST — Download & Save in /images folder

### Hero Banners (large, ~600×700px)
| File Name | What to Search on Google |
|-----------|--------------------------|
| `hero-women.jpg` | "fashion model full body purple background" |
| `hero-beauty.jpg` | "beauty makeup products flat lay" |
| `hero-kids.jpg` | "happy kids colorful clothes" |

### Category Cards (~400×300px)
| File Name | Search Term |
|-----------|-------------|
| `cat-men.jpg` | "mens fashion lookbook street style" |
| `cat-women.jpg` | "women fashion editorial shoot" |
| `cat-kids.jpg` | "kids clothing colorful" |
| `cat-beauty.jpg` | "makeup collection flat lay pink" |
| `cat-skincare.jpg` | "skincare routine products white background" |
| `cat-electronics.jpg` | "earbuds smartwatch tech gadgets" |

### Banners
| File Name | Search Term |
|-----------|-------------|
| `banner-summer.jpg` | "summer fashion sale dress" |
| `banner-beauty.jpg` | "beauty products small banner" |
| `banner-kids.jpg` | "kids fashion banner colorful" |

### Product Images (~300×400px — portrait)
**MEN:**
| File Name | Search Term |
|-----------|-------------|
| `p-men-shirt.jpg` | "oxford shirt men white product" |
| `p-men-jeans.jpg` | "slim fit jeans men blue product" |
| `p-men-polo.jpg` | "polo tshirt men product photo" |
| `p-men-jacket.jpg` | "bomber jacket men olive green" |
| `p-men-shoes.jpg` | "running sneakers nike men product" |
| `p-men-hoodie.jpg` | "oversized hoodie men black product" |
| `p-men-trousers.jpg` | "linen trousers men beige product" |

**WOMEN:**
| File Name | Search Term |
|-----------|-------------|
| `p-women-dress.jpg` | "floral midi dress women product" |
| `p-women-kurti.jpg` | "embroidered kurti women product photo" |
| `p-women-palazzo.jpg` | "palazzo pants women product" |
| `p-women-blouse.jpg` | "satin blouse women product photo" |
| `p-women-shoes.jpg` | "block heel sandals women product" |
| `p-women-coord.jpg` | "tie dye coord set women product" |
| `p-women-heels.jpg` | "strappy heels nude women product" |

**BEAUTY & SKINCARE:**
| File Name | Search Term |
|-----------|-------------|
| `p-beauty-lipstick.jpg` | "matte lipstick product photo red" |
| `p-beauty-foundation.jpg` | "liquid foundation makeup product" |
| `p-beauty-brushes.jpg` | "makeup brush set product photo" |
| `p-beauty-perfume.jpg` | "perfume bottle product photo" |
| `p-skincare-serum.jpg` | "face serum bottle skincare product" |
| `p-skincare-moisturizer.jpg` | "moisturizer cream jar skincare" |
| `p-skincare-toner.jpg` | "toner bottle skincare product" |
| `p-skincare-nightcream.jpg` | "night cream jar skincare product" |

**KIDS:**
| File Name | Search Term |
|-----------|-------------|
| `p-kids-tee.jpg` | "dinosaur print tshirt kids product" |
| `p-kids-frock.jpg` | "pink princess frock girls product" |
| `p-kids-pajama.jpg` | "cartoon pajama set kids product" |
| `p-kids-dungaree.jpg` | "pastel dungaree kids product" |

**ELECTRONICS:**
| File Name | Search Term |
|-----------|-------------|
| `p-elec-earbuds.jpg` | "wireless earbuds TWS product photo black" |
| `p-elec-watch.jpg` | "smartwatch product photo black" |

**REVIEWERS (profile photos ~80×80px):**
| File Name | Search Term |
|-----------|-------------|
| `reviewer1.jpg` | "indian woman profile photo smile" |
| `reviewer2.jpg` | "indian girl portrait photo" |
| `reviewer3.jpg` | "indian woman headshot smile" |

**MISC:**
| File Name | Use |
|-----------|-----|
| `placeholder.jpg` | Default fallback (already created) |

---

## ✨ FEATURES

- 🎨 **Premium Design** — Dark purple/pink gradient theme, Playfair Display + DM Sans fonts
- 🖱️ **Custom cursor** — Smooth trailing cursor effect
- 🌀 **Animated hero slider** — Auto-sliding with manual controls
- 🔍 **Search overlay** — Full-screen animated search
- 🛒 **Add to Cart** — With quantity control, localStorage persistence
- ❤️ **Wishlist** — Toggle and save items
- 👁️ **Quick View** modal — View products without leaving page
- 📦 **3-Step Checkout** — Address → Payment → Review → Confirmation
- 💳 **Payment forms** — Card, UPI, Net Banking, COD
- 👤 **Login / Sign Up** — With password strength meter, localStorage auth
- 📱 **Fully Responsive** — Mobile, tablet, desktop
- 🎴 **Style Quiz section** — Unique "Find Your Style DNA" feature
- 🏷️ **Promo Codes** — Try `SHOPIFY10`
- 🔔 **Toast notifications**
- ↑ **Back to top button**
- 📜 **Scroll animations** — Reveal on scroll with stagger effects

---

## 🚀 HOW TO RUN

Just open `index.html` in your browser. No server needed!

Or use Live Server (VS Code) for best experience.

---

## 💡 TIPS

- All data is stored in `localStorage` — cart, wishlist, user accounts persist across sessions
- Product database is in `js/products.js` — easily add more products
- To add real images: download from Google Images → save with exact filenames → place in `images/` folder
