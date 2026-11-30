import { ArrowUpRight } from "lucide-react";
import { products } from "./catalog";

export function ProductShortcuts() {
  const picks = ["sample-serum", "sample-cleanser", "sample-gift"];
  return (
    <section
      className="section container product-shortcuts"
      aria-labelledby="shortcuts-title"
    >
      <div className="section-heading">
        <div>
          <span className="eyebrow">FIND YOUR LITTLE RITUAL</span>
          <h2 id="shortcuts-title">Таны арчилгаа, таны сонголт.</h2>
        </div>
        <a href="/shop" className="text-link">
          Дэлгүүрт зочлох <ArrowUpRight size={19} />
        </a>
      </div>
      <div className="shortcut-grid">
        {picks.map((id, index) => {
          const product = products.find((item) => item.id === id);
          if (!product) return null;
          return (
            <a
              className="product-shortcut"
              href={`/shop?product=${product.id}`}
              key={id}
            >
              <div className="shortcut-image">
                <img
                  src={product.image}
                  alt={`${product.name} — загвар зураг`}
                  loading="lazy"
                  width="240"
                  height="280"
                />
              </div>
              <div className="shortcut-copy">
                <span className="shortcut-number">
                  0{index + 1} / {product.category}
                </span>
                <h3>{product.name}</h3>
                <span className="shortcut-action">
                  Сонголттой танилцах <ArrowUpRight size={19} />
                </span>
              </div>
            </a>
          );
        })}
      </div>
      <p className="shortcut-disclosure">
        Шинэ дэлгүүрийн загвар сонголтууд · Бодит нэр төрөл, үнийг зөвлөхөөс
        лавлаарай.
      </p>
    </section>
  );
}
