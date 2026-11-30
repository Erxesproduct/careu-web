import { Droplets, Gift, Leaf, Sparkles } from "lucide-react";
import { categories } from "./catalog";

const icons = [Droplets, Leaf, Sparkles, Gift];

export function HeaderShortcuts({
  currentCategory,
}: {
  currentCategory: string | null;
}) {
  return (
    <div className="header-shortcuts-shell">
      <nav
        className="container header-shortcuts"
        aria-label="Бүтээгдэхүүний товчлол"
      >
        <span className="header-shortcuts-label">Шууд сонгох</span>
        {categories.slice(1).map((category, index) => {
          const Icon = icons[index];
          return (
            <a
              href={`/shop?category=${encodeURIComponent(category)}`}
              key={category}
              aria-current={currentCategory === category ? "page" : undefined}
            >
              <Icon size={14} aria-hidden="true" />
              {category}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
