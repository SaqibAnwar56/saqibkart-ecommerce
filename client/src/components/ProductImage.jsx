import { useEffect, useMemo, useState } from "react";
import { getOptimizedProductImage } from "../utils/productImages";

const fallback = "/images/product-fallback.svg";

export default function ProductImage({ image, productName = "", alt = "Product", className = "", width = 640, priority = false }) {
  const src = useMemo(() => getOptimizedProductImage(image, width, productName), [image, width, productName]);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

  return (
    <div className={`product-image-wrap ${loaded ? "is-loaded" : ""} ${className}`}>
      {!loaded && <span className="product-image-skeleton" aria-hidden="true" />}
      <img
        src={failed ? fallback : src}
        alt={alt}
        width={width}
        height={Math.round(width * 0.78)}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className="product-image-media"
        onLoad={() => setLoaded(true)}
        onError={() => { setFailed(true); setLoaded(true); }}
      />
    </div>
  );
}
