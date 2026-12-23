const realProductImages = {
  "/images/puffer-jacket.svg": "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=85",
  "/images/leather-purse.svg": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=85",
  "/images/classic-blazer.svg": "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=1200&q=85",
  "/images/oversized-tshirt.svg": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85",
  "/images/laptop-sleeve.svg": "https://m.media-amazon.com/images/I/71TzEzLX5YL._AC_SL1500_.jpg",
  "/images/crossbody-bag.svg": "https://images.unsplash.com/photo-1568150333201-4c69b66400dc?auto=format&fit=crop&w=1200&q=85",
  "/images/premium-hoodie.svg": "https://images.unsplash.com/photo-1542595735-e9f9932efe8b?auto=format&fit=crop&w=1200&q=85",
  "/images/straight-jeans.svg": "https://images.unsplash.com/photo-1437915015400-137312b61975?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
  "/images/formal-shirt.svg": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=85",
  "/images/women-dress.svg": "https://images.unsplash.com/photo-1762154057377-cc9d3dd6900c?auto=format&fit=crop&w=1200&q=85",
  "/images/perfume.svg": "https://images.unsplash.com/photo-1714218723982-95803a4b23d1?auto=format&fit=crop&w=1200&q=85",
  "/images/bluetooth-speaker.svg": "https://images.unsplash.com/photo-1549400854-b4300f444934?auto=format&fit=crop&w=1200&q=85",
  "/images/mechanical-keyboard.svg": "https://images.unsplash.com/photo-1780592669055-734863098727?auto=format&fit=crop&w=1200&q=85",
  "/images/phone-protector.svg": "https://m.media-amazon.com/images/I/71B7WFLtovL._AC_SL1500_.jpg",
  "/images/women-jacket.svg": "https://www.logo-madeinnepal.com/wp-content/uploads/2023/10/Y5A6230.jpg",
};

const productSpecificImages = {
  "laptop backpack 15-inch": "https://static.wixstatic.com/media/13219c_5b91273412444b4f807ec8920b4d593a~mv2.jpg/v1/fit/w_900%2Ch_900%2Cq_90/file.jpg",
};

export const resolveProductImage = (image, productName = "") => {
  const normalizedName = String(productName).trim().toLowerCase();
  return productSpecificImages[normalizedName] || realProductImages[image] || image;
};

export const getOptimizedProductImage = (image, width = 640, productName = "") => {
  const source = resolveProductImage(image, productName);
  if (!source) return "/images/product-fallback.svg";
  try {
    const url = new URL(source, window.location.origin);
    if (url.hostname.includes("images.unsplash.com")) {
      url.searchParams.set("auto", "format");
      url.searchParams.set("fit", "crop");
      url.searchParams.set("w", String(width));
      url.searchParams.set("q", width <= 320 ? "72" : "78");
    }
    return url.toString();
  } catch {
    return source;
  }
};
