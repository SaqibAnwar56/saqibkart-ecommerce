const products = [
  // =========================
  // ELECTRONICS
  // =========================

  {
    name: "Wireless Bluetooth Headphones",
    image: "/images/headphones.jpg",
    description:
      "Premium over-ear headphones with deep bass, active noise cancellation and long battery life.",
    category: "Electronics",
    price: 7499,
    countInStock: 18,
    rating: 4.8,
    numReviews: 128,
  },
  {
    name: "Smart Watch Series 5",
    image: "/images/smartwatch.jpg",
    description:
      "AMOLED smartwatch with fitness tracking, heart-rate monitoring and notifications.",
    category: "Electronics",
    price: 6499,
    countInStock: 12,
    rating: 4.7,
    numReviews: 89,
  },
  {
    name: "Wireless Earbuds Pro",
    image: "/images/earbuds.jpg",
    description:
      "Compact true wireless earbuds with clear calls, rich audio and charging case.",
    category: "Electronics",
    price: 3499,
    countInStock: 20,
    rating: 4.6,
    numReviews: 102,
  },
  {
    name: "10000mAh Power Bank",
    image: "/images/powerbank.jpg",
    description:
      "Fast-charging 10000mAh power bank with dual USB output and compact design.",
    category: "Electronics",
    price: 2499,
    countInStock: 24,
    rating: 4.6,
    numReviews: 83,
  },
  {
    name: "Laptop Protector Sleeve",
    image:
      "/images/laptop-protector-sleeve.jpg",
    description:
      "Shock-absorbing padded laptop sleeve designed to protect your device from scratches and bumps.",
    category: "Electronics",
    price: 1799,
    countInStock: 26,
    rating: 4.7,
    numReviews: 67,
  },
  {
    name: "Portable Bluetooth Speaker",
    image:
      "/images/portable-bluetooth-speaker.jpg",
    description:
      "Compact wireless speaker with rich sound, clear vocals and all-day portable battery life.",
    category: "Electronics",
    price: 4499,
    countInStock: 17,
    rating: 4.7,
    numReviews: 69,
  },
  {
    name: "RGB Mechanical Keyboard",
    image:
      "/images/rgb-mechanical-keyboard.jpg",
    description:
      "Responsive mechanical keyboard with RGB lighting, tactile switches and a durable frame.",
    category: "Electronics",
    price: 5999,
    countInStock: 13,
    rating: 4.8,
    numReviews: 91,
  },
  {
    name: "Samsung 43-inch Smart TV",
    image:
      "/images/samsung-43-inch-smart-tv.jpg",
    description:
      "Quality electronics product selected for everyday use and value.",
    category: "Electronics",
    price: 129999,
    countInStock: 24,
    rating: 4.4,
    numReviews: 47,
  },
  {
    name: "Sony Noise Cancelling Headphones",
    image:
      "/images/sony-noise-cancelling-headphones.jpg",
    description:
      "Quality electronics product selected for everyday use and value.",
    category: "Electronics",
    price: 74999,
    countInStock: 25,
    rating: 4.5,
    numReviews: 48,
  },
  {
    name: "Anker Fast Charger 65W",
    image:
      "/images/anker-fast-charger-65w.jpg",
    description:
      "Quality electronics product selected for everyday use and value.",
    category: "Electronics",
    price: 8999,
    countInStock: 26,
    rating: 4.6,
    numReviews: 49,
  },
  {
    name: "Wireless Gaming Mouse",
    image:
      "/images/wireless-gaming-mouse.jpg",
    description:
      "Quality electronics product selected for everyday use and value.",
    category: "Electronics",
    price: 4999,
    countInStock: 27,
    rating: 4.7,
    numReviews: 50,
  },
  {
    name: "Mechanical Gaming Keyboard",
    image:
      "/images/mechanical-gaming-keyboard.jpg",
    description:
      "Quality electronics product selected for everyday use and value.",
    category: "Electronics",
    price: 16999,
    countInStock: 28,
    rating: 4.8,
    numReviews: 51,
  },
  {
    name: "Full HD Webcam",
    image:
      "/images/full-hd-webcam.jpg",
    description:
      "Quality electronics product selected for everyday use and value.",
    category: "Electronics",
    price: 2999,
    countInStock: 29,
    rating: 4.2,
    numReviews: 52,
  },
  {
    name: "Portable SSD 1TB",
    image:
      "/images/portable-ssd-1tb.jpg",
    description:
      "Quality electronics product selected for everyday use and value.",
    category: "Electronics",
    price: 16999,
    countInStock: 30,
    rating: 4.3,
    numReviews: 53,
  },
  {
    name: "Wireless Router AC1200",
    image:
      "/images/wireless-router-ac1200.jpg",
    description:
      "Quality electronics product selected for everyday use and value.",
    category: "Electronics",
    price: 4999,
    countInStock: 31,
    rating: 4.4,
    numReviews: 54,
  },
  {
    name: "Bluetooth Soundbar",
    image:
      "/images/bluetooth-soundbar.jpg",
    description:
      "Quality electronics product selected for everyday use and value.",
    category: "Electronics",
    price: 9999,
    countInStock: 32,
    rating: 4.5,
    numReviews: 55,
  },
  {
    name: "Apple AirPods Pro 2",
    image:
      "/images/apple-airpods-pro-2.jpg",
    description:
      "Premium wireless earbuds with immersive sound and a compact charging case.",
    category: "Electronics",
    price: 79999,
    countInStock: 15,
    rating: 4.7,
    numReviews: 84,
  },

  // =========================
  // MOBILES
  // =========================

  {
    name: "Samsung Galaxy A25 5G",
    image:
      "/images/samsung-galaxy-a25-5g.jpg",
    description:
      "Quality mobiles product selected for everyday use and value.",
    category: "Mobiles",
    price: 85000,
    countInStock: 18,
    rating: 4.5,
    numReviews: 41,
  },
  {
    name: "iPhone 15 Pro",
    image:
      "/images/iphone-15-pro.jpg",
    description:
      "Quality mobiles product selected for everyday use and value.",
    category: "Mobiles",
    price: 420000,
    countInStock: 19,
    rating: 4.6,
    numReviews: 42,
  },
  {
    name: "Google Pixel 8",
    image:
      "/images/google-pixel-8.jpg",
    description:
      "Quality mobiles product selected for everyday use and value.",
    category: "Mobiles",
    price: 145000,
    countInStock: 20,
    rating: 4.7,
    numReviews: 43,
  },
  {
    name: "OnePlus Nord CE 4",
    image:
      "/images/oneplus-nord-ce-4.jpg",
    description:
      "Quality mobiles product selected for everyday use and value.",
    category: "Mobiles",
    price: 69999,
    countInStock: 21,
    rating: 4.8,
    numReviews: 44,
  },
  {
    name: "Xiaomi Redmi Note 13",
    image:
      "/images/xiaomi-redmi-note-13.jpg",
    description:
      "Quality mobiles product selected for everyday use and value.",
    category: "Mobiles",
    price: 46999,
    countInStock: 22,
    rating: 4.2,
    numReviews: 45,
  },
  {
    name: "Realme C67",
    image:
      "/images/realme-c67.jpg",
    description:
      "Quality mobiles product selected for everyday use and value.",
    category: "Mobiles",
    price: 44999,
    countInStock: 23,
    rating: 4.3,
    numReviews: 46,
  },
  {
    name: "Tempered Glass Screen Protector",
    image:
      "/images/tempered-glass-screen-protector.jpg",
    description:
      "9H tempered glass protector with edge-to-edge coverage and crystal-clear touch response.",
    category: "Mobiles",
    price: 499,
    countInStock: 60,
    rating: 4.5,
    numReviews: 104,
  },

  // =========================
  // MEN
  // =========================

  {
    name: "Men's Leather Wallet",
    image: "/images/wallet.jpg",
    description:
      "Slim genuine-leather wallet with multiple card slots and a secure cash section.",
    category: "Men",
    price: 1799,
    countInStock: 28,
    rating: 4.5,
    numReviews: 77,
  },
  {
    name: "Premium Cotton T-Shirt",
    image: "/images/tshirt.jpg",
    description:
      "Soft breathable cotton crew-neck T-shirt designed for everyday comfort.",
    category: "Men",
    price: 1299,
    countInStock: 45,
    rating: 4.5,
    numReviews: 65,
  },
  {
    name: "Men's Puffer Jacket",
    image:
      "/images/men-s-puffer-jacket.jpg",
    description:
      "Warm lightweight puffer jacket with a water-resistant outer shell and premium quilted finish.",
    category: "Men",
    price: 6999,
    countInStock: 14,
    rating: 4.7,
    numReviews: 74,
  },
  {
    name: "Classic Tailored Blazer",
    image:
      "/images/classic-tailored-blazer.jpg",
    description:
      "Smart tailored blazer with a clean silhouette for office wear, events and formal occasions.",
    category: "Men",
    price: 7999,
    countInStock: 11,
    rating: 4.6,
    numReviews: 48,
  },
  {
    name: "Oversized Cotton T-Shirt",
    image:
      "/images/oversized-cotton-t-shirt.jpg",
    description:
      "Soft heavyweight cotton T-shirt with a relaxed fit and modern everyday styling.",
    category: "Men",
    price: 1499,
    countInStock: 40,
    rating: 4.6,
    numReviews: 82,
  },
  {
    name: "Classic Straight Fit Jeans",
    image:
      "/images/classic-straight-fit-jeans.jpg",
    description:
      "Comfortable straight-fit denim with durable stitching and a timeless five-pocket design.",
    category: "Men",
    price: 3299,
    countInStock: 27,
    rating: 4.6,
    numReviews: 71,
  },
  {
    name: "Men's Formal Shirt",
    image:
      "/images/men-s-formal-shirt.jpg",
    description:
      "Breathable formal shirt with a crisp collar and refined finish for work and occasions.",
    category: "Men",
    price: 2499,
    countInStock: 31,
    rating: 4.5,
    numReviews: 63,
  },
  {
    name: "Men's Oxford Casual Shirt",
    image:
      "/images/men-s-oxford-casual-shirt.jpg",
    description:
      "Quality men product selected for everyday use and value.",
    category: "Men",
    price: 3999,
    countInStock: 33,
    rating: 4.6,
    numReviews: 56,
  },
  {
    name: "Men's Slim Fit Chinos",
    image:
      "/images/men-s-slim-fit-chinos.jpg",
    description:
      "Quality men product selected for everyday use and value.",
    category: "Men",
    price: 3499,
    countInStock: 34,
    rating: 4.7,
    numReviews: 57,
  },
  {
    name: "Men's Denim Jacket",
    image:
      "/images/men-s-denim-jacket.jpg",
    description:
      "Quality men product selected for everyday use and value.",
    category: "Men",
    price: 5999,
    countInStock: 35,
    rating: 4.8,
    numReviews: 58,
  },
  {
    name: "Men's Casual Polo",
    image:
      "/images/men-s-casual-polo.jpg",
    description:
      "Quality men product selected for everyday use and value.",
    category: "Men",
    price: 2499,
    countInStock: 36,
    rating: 4.2,
    numReviews: 59,
  },
  {
    name: "Men's Running Tracksuit",
    image:
      "/images/men-s-running-tracksuit.jpg",
    description:
      "Quality men product selected for everyday use and value.",
    category: "Men",
    price: 4499,
    countInStock: 37,
    rating: 4.3,
    numReviews: 60,
  },
  {
    name: "Men's Formal Trousers",
    image:
      "/images/men-s-formal-trousers.jpg",
    description:
      "Quality men product selected for everyday use and value.",
    category: "Men",
    price: 3999,
    countInStock: 38,
    rating: 4.4,
    numReviews: 61,
  },
  {
    name: "Men's Leather Belt",
    image:
      "/images/men-s-leather-belt.jpg",
    description:
      "Quality men product selected for everyday use and value.",
    category: "Men",
    price: 1599,
    countInStock: 39,
    rating: 4.5,
    numReviews: 62,
  },
  {
    name: "Men's Winter Knit Sweater",
    image:
      "/images/men-s-winter-knit-sweater.jpg",
    description:
      "Quality men product selected for everyday use and value.",
    category: "Men",
    price: 4499,
    countInStock: 40,
    rating: 4.6,
    numReviews: 63,
  },

  // =========================
  // WOMEN
  // =========================

  {
    name: "Women's Leather Tote Purse",
    image:
      "/images/women-s-leather-tote-purse.jpg",
    description:
      "Elegant everyday tote with spacious compartments, durable handles and a premium finish.",
    category: "Women",
    price: 5999,
    countInStock: 18,
    rating: 4.8,
    numReviews: 93,
  },
  {
    name: "Women's Crossbody Bag",
    image:
      "/images/women-s-crossbody-bag.jpg",
    description:
      "Compact crossbody bag with organized pockets and an adjustable strap for daily use.",
    category: "Women",
    price: 3299,
    countInStock: 21,
    rating: 4.7,
    numReviews: 59,
  },
  {
    name: "Elegant Women's Dress",
    image:
      "/images/elegant-women-s-dress.jpg",
    description:
      "Elegant day-to-evening dress with a flattering silhouette and comfortable premium fabric.",
    category: "Women",
    price: 4999,
    countInStock: 15,
    rating: 4.8,
    numReviews: 76,
  },
  {
    name: "Women's Winter Jacket",
    image:
      "/images/women-s-winter-jacket.jpg",
    description:
      "Stylish insulated winter jacket with a soft lining, secure pockets and a comfortable fit.",
    category: "Women",
    price: 6499,
    countInStock: 12,
    rating: 4.7,
    numReviews: 57,
  },
  {
    name: "Women's Casual Blouse",
    image:
      "/images/women-s-casual-blouse.jpg",
    description:
      "Quality women product selected for everyday use and value.",
    category: "Women",
    price: 2799,
    countInStock: 10,
    rating: 4.7,
    numReviews: 64,
  },
  {
    name: "Women's Wide Leg Trousers",
    image:
      "/images/women-s-wide-leg-trousers.jpg",
    description:
      "Quality women product selected for everyday use and value.",
    category: "Women",
    price: 3699,
    countInStock: 11,
    rating: 4.8,
    numReviews: 65,
  },
  {
    name: "Women's Denim Jacket",
    image:
      "/images/women-s-denim-jacket.jpg",
    description:
      "Quality women product selected for everyday use and value.",
    category: "Women",
    price: 5999,
    countInStock: 12,
    rating: 4.2,
    numReviews: 66,
  },
  {
    name: "Women's Knit Sweater",
    image:
      "/images/women-s-knit-sweater.jpg",
    description:
      "Quality women product selected for everyday use and value.",
    category: "Women",
    price: 3999,
    countInStock: 13,
    rating: 4.3,
    numReviews: 67,
  },
  {
    name: "Women's Running Set",
    image:
      "/images/women-s-running-set.jpg",
    description:
      "Quality women product selected for everyday use and value.",
    category: "Women",
    price: 4499,
    countInStock: 14,
    rating: 4.4,
    numReviews: 68,
  },
  {
    name: "Women's Formal Blazer",
    image:
      "/images/women-s-formal-blazer.jpg",
    description:
      "Quality women product selected for everyday use and value.",
    category: "Women",
    price: 7499,
    countInStock: 15,
    rating: 4.5,
    numReviews: 69,
  },
  {
    name: "Women's Everyday Flats",
    image:
      "/images/women-s-everyday-flats.jpg",
    description:
      "Quality women product selected for everyday use and value.",
    category: "Women",
    price: 3299,
    countInStock: 16,
    rating: 4.6,
    numReviews: 70,
  },

  // =========================
  // KIDS
  // =========================

  {
    name: "Girls Floral Dress",
    image:
      "/images/girls-floral-dress.jpg",
    description:
      "Quality kids product selected for everyday use and value.",
    category: "Kids",
    price: 2999,
    countInStock: 17,
    rating: 4.7,
    numReviews: 71,
  },
  {
    name: "Boys Casual Hoodie",
    image:
      "/images/boys-casual-hoodie.jpg",
    description:
      "Quality kids product selected for everyday use and value.",
    category: "Kids",
    price: 2799,
    countInStock: 18,
    rating: 4.8,
    numReviews: 72,
  },
  {
    name: "Kids Running Sneakers",
    image:
      "/images/kids-running-sneakers.jpg",
    description:
      "Quality kids product selected for everyday use and value.",
    category: "Kids",
    price: 3999,
    countInStock: 19,
    rating: 4.2,
    numReviews: 73,
  },
  {
    name: "Kids School Backpack",
    image:
      "/images/kids-school-backpack.jpg",
    description:
      "Quality kids product selected for everyday use and value.",
    category: "Kids",
    price: 2499,
    countInStock: 20,
    rating: 4.3,
    numReviews: 74,
  },
  {
    name: "Kids Cotton T-Shirt",
    image:
      "/images/kids-cotton-t-shirt.jpg",
    description:
      "Quality kids product selected for everyday use and value.",
    category: "Kids",
    price: 1499,
    countInStock: 21,
    rating: 4.4,
    numReviews: 75,
  },
  {
    name: "Baby Winter Romper",
    image:
      "/images/baby-winter-romper.jpg",
    description:
      "Quality kids product selected for everyday use and value.",
    category: "Kids",
    price: 1999,
    countInStock: 22,
    rating: 4.5,
    numReviews: 76,
  },
  {
    name: "Kids Water Bottle",
    image:
      "/images/kids-water-bottle.jpg",
    description:
      "Quality kids product selected for everyday use and value.",
    category: "Kids",
    price: 999,
    countInStock: 23,
    rating: 4.6,
    numReviews: 77,
  },

  // =========================
  // BAGS
  // =========================

  {
    name: "Travel Backpack",
    image: "/images/backpack.jpg",
    description:
      "Durable water-resistant backpack with laptop sleeve and multiple organizer pockets.",
    category: "Bags",
    price: 3999,
    countInStock: 16,
    rating: 4.8,
    numReviews: 91,
  },
  {
    name: "Laptop Shoulder Bag",
    image: "/images/laptopbag.jpg",
    description:
      "Professional padded laptop shoulder bag with compartments for work essentials.",
    category: "Bags",
    price: 2799,
    countInStock: 17,
    rating: 4.7,
    numReviews: 61,
  },
  {
    name: "Leather Crossbody Handbag",
    image:
      "/images/leather-crossbody-handbag.jpg",
    description:
      "Quality bags product selected for everyday use and value.",
    category: "Bags",
    price: 4999,
    countInStock: 24,
    rating: 4.7,
    numReviews: 78,
  },
  {
    name: "Canvas Tote Bag",
    image:
      "/images/canvas-tote-bag.jpg",
    description:
      "Quality bags product selected for everyday use and value.",
    category: "Bags",
    price: 1999,
    countInStock: 25,
    rating: 4.8,
    numReviews: 79,
  },
  {
    name: "Laptop Backpack 15-inch",
    image:
      "/images/laptop-backpack-15-inch.jpg",
    description:
      "Quality bags product selected for everyday use and value.",
    category: "Bags",
    price: 4499,
    countInStock: 26,
    rating: 4.2,
    numReviews: 80,
  },
  {
    name: "Travel Duffel Bag",
    image:
      "/images/travel-duffel-bag.jpg",
    description:
      "Quality bags product selected for everyday use and value.",
    category: "Bags",
    price: 3999,
    countInStock: 27,
    rating: 4.3,
    numReviews: 81,
  },
  {
    name: "Mini Shoulder Bag",
    image:
      "/images/mini-shoulder-bag.jpg",
    description:
      "Quality bags product selected for everyday use and value.",
    category: "Bags",
    price: 2499,
    countInStock: 28,
    rating: 4.4,
    numReviews: 82,
  },
  {
    name: "Sports Gym Bag",
    image:
      "/images/sports-gym-bag.jpg",
    description:
      "Quality bags product selected for everyday use and value.",
    category: "Bags",
    price: 2999,
    countInStock: 29,
    rating: 4.5,
    numReviews: 83,
  },

  // =========================
  // SHOES
  // =========================

  {
    name: "Premium Running Sneakers",
    image: "/images/sneakers.jpg",
    description:
      "Lightweight everyday running sneakers with breathable comfort and cushioned soles.",
    category: "Shoes",
    price: 5499,
    countInStock: 25,
    rating: 4.6,
    numReviews: 156,
  },
  {
    name: "Running Shoes Pro",
    image:
      "/images/running-shoes-pro.jpg",
    description:
      "Quality shoes product selected for everyday use and value.",
    category: "Shoes",
    price: 6999,
    countInStock: 30,
    rating: 4.6,
    numReviews: 84,
  },
  {
    name: "Classic White Sneakers",
    image:
      "/images/classic-white-sneakers.jpg",
    description:
      "Quality shoes product selected for everyday use and value.",
    category: "Shoes",
    price: 4999,
    countInStock: 31,
    rating: 4.7,
    numReviews: 85,
  },
  {
    name: "Leather Formal Shoes",
    image:
      "/images/leather-formal-shoes.jpg",
    description:
      "Quality shoes product selected for everyday use and value.",
    category: "Shoes",
    price: 8999,
    countInStock: 32,
    rating: 4.8,
    numReviews: 86,
  },
  {
    name: "Women's Walking Shoes",
    image:
      "/images/women-s-walking-shoes.jpg",
    description:
      "Quality shoes product selected for everyday use and value.",
    category: "Shoes",
    price: 5499,
    countInStock: 33,
    rating: 4.2,
    numReviews: 87,
  },
  {
    name: "Casual Slip-On Shoes",
    image:
      "/images/casual-slip-on-shoes.jpg",
    description:
      "Quality shoes product selected for everyday use and value.",
    category: "Shoes",
    price: 3499,
    countInStock: 34,
    rating: 4.3,
    numReviews: 88,
  },
  {
    name: "Sports Training Shoes",
    image:
      "/images/sports-training-shoes.jpg",
    description:
      "Quality shoes product selected for everyday use and value.",
    category: "Shoes",
    price: 5999,
    countInStock: 35,
    rating: 4.4,
    numReviews: 89,
  },

  // =========================
  // HOME & KITCHEN
  // =========================

  {
    name: "Ceramic Coffee Mugs Set",
    image: "/images/mugs.jpg",
    description:
      "Elegant set of three ceramic mugs, microwave safe and perfect for daily coffee.",
    category: "Home & Kitchen",
    price: 1799,
    countInStock: 30,
    rating: 4.7,
    numReviews: 64,
  },
  {
    name: "Stainless Steel Water Bottle",
    image: "/images/waterbottle.jpg",
    description:
      "Double-wall insulated bottle that keeps drinks cold or hot for hours.",
    category: "Home & Kitchen",
    price: 1999,
    countInStock: 40,
    rating: 4.7,
    numReviews: 58,
  },
  {
    name: "LED Desk Lamp",
    image: "/images/desklamp.jpg",
    description:
      "Modern adjustable LED desk lamp with soft light and touch controls.",
    category: "Home & Kitchen",
    price: 2299,
    countInStock: 19,
    rating: 4.4,
    numReviews: 46,
  },
  {
    name: "Stainless Steel Cookware Set",
    image:
      "/images/stainless-steel-cookware-set.jpg",
    description:
      "Quality home & kitchen product selected for everyday use and value.",
    category: "Home & Kitchen",
    price: 7499,
    countInStock: 36,
    rating: 4.5,
    numReviews: 90,
  },
  {
    name: "Nonstick Frying Pan",
    image:
      "/images/nonstick-frying-pan.jpg",
    description:
      "Quality home & kitchen product selected for everyday use and value.",
    category: "Home & Kitchen",
    price: 2999,
    countInStock: 37,
    rating: 4.6,
    numReviews: 91,
  },
  {
    name: "Electric Kettle 1.7L",
    image:
      "/images/electric-kettle-1-7l.jpg",
    description:
      "Quality home & kitchen product selected for everyday use and value.",
    category: "Home & Kitchen",
    price: 4499,
    countInStock: 38,
    rating: 4.7,
    numReviews: 92,
  },
  {
    name: "Modern Table Lamp",
    image:
      "/images/modern-table-lamp.jpg",
    description:
      "Quality home & kitchen product selected for everyday use and value.",
    category: "Home & Kitchen",
    price: 2799,
    countInStock: 39,
    rating: 4.8,
    numReviews: 93,
  },
  {
    name: "Memory Foam Pillow",
    image:
      "/images/memory-foam-pillow.jpg",
    description:
      "Quality home & kitchen product selected for everyday use and value.",
    category: "Home & Kitchen",
    price: 2499,
    countInStock: 40,
    rating: 4.2,
    numReviews: 94,
  },
  {
    name: "Minimal Wall Clock",
    image:
      "/images/minimal-wall-clock.jpg",
    description:
      "Quality home & kitchen product selected for everyday use and value.",
    category: "Home & Kitchen",
    price: 1499,
    countInStock: 10,
    rating: 4.3,
    numReviews: 95,
  },
  {
    name: "Scented Candle Set",
    image:
      "/images/scented-candle-set.jpg",
    description:
      "Quality home & kitchen product selected for everyday use and value.",
    category: "Home & Kitchen",
    price: 1999,
    countInStock: 11,
    rating: 4.4,
    numReviews: 96,
  },
  {
    name: "Ceramic Dinner Set",
    image:
      "/images/ceramic-dinner-set.jpg",
    description:
      "Quality home & kitchen product selected for everyday use and value.",
    category: "Home & Kitchen",
    price: 4999,
    countInStock: 12,
    rating: 4.5,
    numReviews: 97,
  },
  {
    name: "Modern Office Chair",
    image:
      "/images/modern-office-chair.jpg",
    description:
      "Ergonomic office chair with supportive cushioning for long working sessions.",
    category: "Home & Kitchen",
    price: 27999,
    countInStock: 9,
    rating: 4.6,
    numReviews: 61,
  },

  // =========================
  // BEAUTY
  // =========================

  {
    name: "Signature Eau de Parfum",
    image:
      "/images/signature-eau-de-parfum.jpg",
    description:
      "Long-lasting refined fragrance with fresh top notes and a warm, sophisticated base.",
    category: "Beauty",
    price: 3999,
    countInStock: 20,
    rating: 4.6,
    numReviews: 55,
  },
  {
    name: "Vitamin C Face Serum",
    image:
      "/images/vitamin-c-face-serum.jpg",
    description:
      "Quality beauty product selected for everyday use and value.",
    category: "Beauty",
    price: 1999,
    countInStock: 13,
    rating: 4.6,
    numReviews: 98,
  },
  {
    name: "Hydrating Face Moisturizer",
    image:
      "/images/hydrating-face-moisturizer.jpg",
    description:
      "Quality beauty product selected for everyday use and value.",
    category: "Beauty",
    price: 2499,
    countInStock: 14,
    rating: 4.7,
    numReviews: 99,
  },
  {
    name: "Matte Lipstick Set",
    image:
      "/images/matte-lipstick-set.jpg",
    description:
      "Quality beauty product selected for everyday use and value.",
    category: "Beauty",
    price: 2499,
    countInStock: 15,
    rating: 4.8,
    numReviews: 100,
  },
  {
    name: "Makeup Brush Set",
    image:
      "/images/makeup-brush-set.jpg",
    description:
      "Quality beauty product selected for everyday use and value.",
    category: "Beauty",
    price: 1999,
    countInStock: 16,
    rating: 4.2,
    numReviews: 101,
  },
  {
    name: "Hair Dryer Pro",
    image:
      "/images/hair-dryer-pro.jpg",
    description:
      "Quality beauty product selected for everyday use and value.",
    category: "Beauty",
    price: 4499,
    countInStock: 17,
    rating: 4.3,
    numReviews: 102,
  },

  // =========================
  // ACCESSORIES
  // =========================

  {
    name: "Polarized Sunglasses",
    image: "/images/sunglasses.jpg",
    description:
      "Classic polarized sunglasses with UV protection and lightweight frame.",
    category: "Accessories",
    price: 1499,
    countInStock: 35,
    rating: 4.5,
    numReviews: 110,
  },
  {
    name: "Stylish Baseball Cap",
    image: "/images/cap.jpg",
    description:
      "Classic adjustable baseball cap with a clean minimal design for daily wear.",
    category: "Accessories",
    price: 999,
    countInStock: 32,
    rating: 4.4,
    numReviews: 52,
  },

  // =========================
  // SPORTS
  // =========================

  {
    name: "Non-Slip Yoga Mat",
    image: "/images/yogamat.jpg",
    description:
      "Comfortable 6mm non-slip yoga mat with excellent grip for home workouts.",
    category: "Sports",
    price: 2499,
    countInStock: 22,
    rating: 4.6,
    numReviews: 73,
  },
  {
    name: "Sports Training Gloves",
    image:
      "/images/sports-training-gloves.jpg",
    description:
      "Quality sports product selected for everyday use and value.",
    category: "Sports",
    price: 2499,
    countInStock: 18,
    rating: 4.4,
    numReviews: 103,
  },
  {
    name: "Adjustable Dumbbell Set",
    image:
      "/images/adjustable-dumbbell-set.jpg",
    description:
      "Quality sports product selected for everyday use and value.",
    category: "Sports",
    price: 8999,
    countInStock: 19,
    rating: 4.5,
    numReviews: 104,
  },
  {
    name: "Football Match Ball",
    image:
      "/images/football-match-ball.jpg",
    description:
      "Quality sports product selected for everyday use and value.",
    category: "Sports",
    price: 2799,
    countInStock: 20,
    rating: 4.6,
    numReviews: 105,
  },
  {
    name: "Basketball Official Size",
    image:
      "/images/basketball-official-size.jpg",
    description:
      "Quality sports product selected for everyday use and value.",
    category: "Sports",
    price: 3999,
    countInStock: 21,
    rating: 4.7,
    numReviews: 106,
  },
  {
    name: "Resistance Bands Set",
    image:
      "/images/resistance-bands-set.jpg",
    description:
      "Quality sports product selected for everyday use and value.",
    category: "Sports",
    price: 1499,
    countInStock: 22,
    rating: 4.8,
    numReviews: 107,
  },
  {
    name: "Camping Tent 2 Person",
    image:
      "/images/camping-tent-2-person.jpg",
    description:
      "Quality sports product selected for everyday use and value.",
    category: "Sports",
    price: 6999,
    countInStock: 23,
    rating: 4.2,
    numReviews: 108,
  },

  // =========================
  // UNISEX
  // =========================

  {
    name: "Premium Fleece Hoodie",
    image:
      "/images/premium-fleece-hoodie.jpg",
    description:
      "Cozy fleece hoodie with a soft interior, ribbed cuffs and a versatile regular fit.",
    category: "Unisex",
    price: 3499,
    countInStock: 23,
    rating: 4.8,
    numReviews: 88,
  },
];

export default products;
