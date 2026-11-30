import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Heart,
  Leaf,
  Menu,
  MessageCircle,
  Minus,
  Package,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import {
  categories,
  FACEBOOK_URL,
  MESSENGER_URL,
  money,
  PHONE,
  products,
  selectProducts,
  type Product,
  type Sort,
} from "./catalog";
import {
  CART_KEY,
  FAVORITES_KEY,
  MAX_QUANTITY,
  cartSubtotal,
  changeQuantity,
  parseCart,
  parseFavorites,
} from "./commerce";
import { PaymentInfo } from "./PaymentInfo";
import { ReceiptInfo } from "./ReceiptInfo";
import { DeliveryInfo } from "./DeliveryInfo";
import { InquirySummary } from "./InquirySummary";
import { ProductShortcuts } from "./ProductShortcuts";

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function Modal({
  title,
  onClose,
  children,
  className = "",
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      aria-label={title}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-heading">
        <h2>{title}</h2>
        <button className="icon-button" aria-label="Хаах" onClick={onClose}>
          <X size={22} />
        </button>
      </div>
      {children}
    </dialog>
  );
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a
      className={`brand ${light ? "brand-light" : ""}`}
      href="/"
      aria-label="Care U — Нүүр хуудас"
    >
      <span className="brand-word">
        Care<span className="brand-dot">·</span>You
        <span className="brand-heart">♥</span>
      </span>
      <span className="brand-tagline">EVERYDAY FRESH</span>
    </a>
  );
}

const faqs = [
  {
    question: "Бүтээгдэхүүнээ хэрхэн захиалах вэ?",
    answer:
      "Одоогоор та манай Facebook хуудас руу зурвас бичих эсвэл 7272 9909 дугаараар холбогдож, бодит бүтээгдэхүүн, үнэ болон нөөцийг лавлан захиалах боломжтой. Энэ сайтын каталог нь шинэ дизайны танилцуулга юм.",
  },
  {
    question: "Хүргэлтийн мэдээллийг хаанаас авах вэ?",
    answer:
      "Care U хүргэлттэй. Хаяг, хүргэлтийн боломж, хугацаа болон төлбөрөө захиалга баталгаажуулахаас өмнө манай зөвлөхтэй тохироорой.",
  },
  {
    question: "Ямар төлбөрийн хэрэгсэл ашиглаж болох вэ?",
    answer:
      "Боломжтой төлбөрийн нөхцөлийг Care U-ийн зөвлөхөөс лавлана уу. Энэ танилцуулгын сайтаар төлбөр авахгүй. Facebook хуудаст Pocket app дурдагдсан; тухайн захиалгад ашиглах боломжийг баталгаажуулаарай.",
  },
  {
    question: "Сайтын үнэ, зураг бодит бүтээгдэхүүнийх үү?",
    answer:
      "Каталогийн бүтээгдэхүүн, үнэ нь загвар өгөгдөл, зураг нь дүрслэлийн зориулалттай. Бодит нэр төрөл, найрлага, хэмжээ, үнэ болон нөөцийг зөвлөхөөс лавлана уу.",
  },
];

export function App() {
  const isShop = window.location.pathname.replace(/\/$/, "") === "/shop";
  const params = new URLSearchParams(window.location.search);
  const [query, setQuery] = useState(() => params.get("q") ?? "");
  const [category, setCategory] = useState<string>(
    () =>
      categories.find((value) => value === params.get("category")) ?? "Бүгд",
  );
  const [sort, setSort] = useState<Sort>("featured");
  const [favoritesOnly, setFavoritesOnly] = useState(
    () => params.get("favorites") === "1",
  );
  const [favorites, setFavorites] = useState(() =>
    parseFavorites(readStorage(FAVORITES_KEY)),
  );
  const [cart, setCart] = useState(() => parseCart(readStorage(CART_KEY)));
  const [cartOpen, setCartOpen] = useState(false);
  const [deliveryArea, setDeliveryArea] = useState("");
  const [selected, setSelected] = useState<Product | null>(() =>
    isShop
      ? (products.find((product) => product.id === params.get("product")) ??
        null)
      : null,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const visible = selectProducts(
    query,
    category,
    sort,
    favoritesOnly ? favorites : undefined,
  );
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    document.title = isShop
      ? "Дэлгүүр · Care U — Everyday Fresh"
      : "Care U — Өдөр бүрийн бяцхан халамж";
  }, [isShop]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* Browsing remains available when storage is disabled. */
    }
  }, [cart]);
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      /* Favorites remain available for this visit. */
    }
  }, [favorites]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function addToCart(product: Product) {
    const quantity = cart.find((item) => item.id === product.id)?.quantity ?? 0;
    if (quantity >= MAX_QUANTITY) {
      setToast("Нэг бүтээгдэхүүнийг 10 хүртэл ширхгээр сонгох боломжтой.");
      return;
    }
    setCart((current) => changeQuantity(current, product.id, 1));
    setToast(`${product.name} сагсанд нэмэгдлээ`);
  }

  function toggleFavorite(product: Product) {
    const saved = favorites.includes(product.id);
    setFavorites((current) =>
      saved
        ? current.filter((id) => id !== product.id)
        : [...current, product.id],
    );
    setToast(
      saved ? "Хадгалсан сонголтоос хаслаа" : "Таны дуртай сонголтод хадгаллаа",
    );
  }

  function chooseCategory(value: string) {
    if (!isShop) {
      window.location.assign(`/shop?category=${encodeURIComponent(value)}`);
      return;
    }
    setCategory(value);
    setFavoritesOnly(false);
    setQuery("");
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Үндсэн агуулга руу очих
      </a>
      <header id="home" className="header">
        <div className="container header-main">
          <Brand />
          <nav className="desktop-nav" aria-label="Үндсэн цэс">
            <a
              className={!isShop ? "active" : ""}
              href="/"
              aria-current={!isShop ? "page" : undefined}
            >
              Нүүр
            </a>
            <a
              className={isShop ? "active" : ""}
              href="/shop"
              aria-current={isShop ? "page" : undefined}
            >
              Дэлгүүр
            </a>
            <a href="/#our-story">Бидний тухай</a>
            <a href="#contact">Холбоо барих</a>
          </nav>
          <form className="header-search" action="/shop" role="search">
            <label className="sr-only" htmlFor="header-search">
              Бүтээгдэхүүн хайх
            </label>
            <input
              id="header-search"
              type="search"
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Бараа хайх..."
            />
            <button type="submit" aria-label="Хайх">
              <Search size={19} />
            </button>
          </form>
          <div className="header-tools">
            <button
              className={`icon-button favorites-header ${favoritesOnly ? "is-active" : ""}`}
              aria-label={`Хадгалсан бүтээгдэхүүн, ${favorites.length}`}
              onClick={() => {
                if (!isShop) {
                  window.location.assign("/shop?favorites=1");
                  return;
                }
                setFavoritesOnly((value) => !value);
                setCategory("Бүгд");
                setQuery("");
                document
                  .getElementById("catalog")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Heart size={21} />
              {favorites.length > 0 && (
                <span className="small-count">{favorites.length}</span>
              )}
            </button>
            <button
              className="cart-trigger"
              aria-label={`Сагс нээх, ${count} бүтээгдэхүүн`}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag size={20} />
              <span className="cart-word">Сагс</span>
              <span className="cart-count">{count}</span>
            </button>
            <button
              className="icon-button mobile-menu-button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Цэс хаах" : "Цэс нээх"}
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Гар утасны цэс"
          >
            {[
              ["Нүүр", "/"],
              ["Дэлгүүр", "/shop"],
              ["Бидний тухай", "/#our-story"],
              ["Холбоо барих", "#contact"],
            ].map(([label, href]) => (
              <a href={href} key={href} onClick={() => setMenuOpen(false)}>
                {label}
                <ArrowUpRight size={17} />
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="main" className={isShop ? "shop-page" : "home-page"}>
        {!isShop && (
          <>
            <section className="hero container" aria-labelledby="hero-title">
              <div className="hero-copy">
                <div className="eyebrow">
                  <span /> A LITTLE CARE, EVERY DAY
                </div>
                <h1 id="hero-title">
                  Өөртөө зориулах
                  <br />
                  бяцхан <em>халамж.</em>
                </h1>
                <p>
                  Өдрийг өнгөлөх жижигхэн дадал.
                  <br />
                  Өөрийгөө хайрлах таны орон зай — Care U.
                </p>
                <a href="/shop" className="button button-blue">
                  Өөрийн сонголтоо олох <ArrowUpRight size={19} />
                </a>
                <div className="hero-bottom">
                  <span className="tiny-flower" aria-hidden="true">
                    ✳
                  </span>
                  <span>
                    Everyday fresh.
                    <br />
                    <strong>Everyday you.</strong>
                  </span>
                  <div className="hero-line" />
                  <span className="hero-bottom-note">
                    Танд зориулсан
                    <br />
                    өдөр тутмын арчилгаа
                  </span>
                </div>
              </div>
              <div className="hero-art">
                <img
                  className="hero-photo"
                  src="/images/hero.jpg"
                  alt="Зөөлөн гэрэл дэх арчилгааны бүтээгдэхүүний дүрслэл"
                  fetchPriority="high"
                  width="1000"
                  height="1200"
                />
                <div className="hero-shade" />
                <span className="hero-photo-label">
                  THE ART OF EVERYDAY CARE
                </span>
                <div className="fresh-seal">
                  <Leaf size={23} strokeWidth={1.3} />
                  <span>
                    A MOMENT
                    <br />
                    FOR YOURSELF
                  </span>
                </div>
                <div className="hero-caption">
                  <span>
                    Less rush.
                    <br />
                    <i>More you.</i>
                  </span>
                  <span className="photo-index">01 / CARE U</span>
                </div>
                <div className="floating-note">
                  <span className="note-icon">
                    <Heart size={20} strokeWidth={1.4} />
                  </span>
                  <div>
                    <strong>Халамж танаас эхэлнэ.</strong>
                    <span>Өнөөдөр өөртөө цаг гаргаарай</span>
                  </div>
                </div>
              </div>
            </section>
            <div className="service-strip container">
              <div>
                <Truck size={22} />
                <span>
                  <strong>Таны хаягаар хүргэнэ</strong>
                  <small>Нөхцөлөө зөвлөхөөс лавлаарай</small>
                </span>
              </div>
              <div>
                <MessageCircle size={22} />
                <span>
                  <strong>Хамтдаа сонгоё</strong>
                  <small>Танд тохирох сонголтын тухай ярилцъя</small>
                </span>
              </div>
              <div>
                <Heart size={22} />
                <span>
                  <strong>Өдөр бүрийн бяцхан халамж</strong>
                  <small>Everyday fresh, everyday you</small>
                </span>
              </div>
              <a href={`tel:+976${PHONE}`}>
                <Phone size={21} />
                <span>
                  <strong>7272 9909</strong>
                  <small>Бидэнтэй шууд холбогдох</small>
                </span>
                <ArrowUpRight size={17} />
              </a>
            </div>

            <ProductShortcuts />
          </>
        )}

        {isShop && (
          <section
            id="catalog"
            className="section catalog-section"
            aria-labelledby="catalog-title"
          >
            <div className="container">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">THE EVERYDAY EDIT</span>
                  <nav className="breadcrumbs" aria-label="Хуудасны зам">
                    <a href="/">Нүүр</a>
                    <ChevronRight size={14} />
                    <span>Дэлгүүр</span>
                  </nav>
                  <h1 id="catalog-title">Таны арчилгааны булан.</h1>
                </div>
                <span className="section-aside">
                  Өөртөө цаг гаргах
                  <br />
                  шалтгаан хэрэггүй.
                </span>
              </div>
              <div className="catalog-notice">
                <Sparkles size={16} />
                <p>
                  Шинэ дэлгүүрийн танилцуулга · Доорх бүтээгдэхүүн, үнэ нь{" "}
                  <strong>загвар өгөгдөл</strong>. Бодит нэр төрөл, үнийг{" "}
                  <a href={MESSENGER_URL} target="_blank" rel="noreferrer">
                    зөвлөхөөс лавлах <ArrowUpRight size={12} />
                  </a>
                </p>
              </div>
              <div className="catalog-toolbar">
                <div
                  className="filter-tabs"
                  role="group"
                  aria-label="Бүтээгдэхүүний ангилал"
                >
                  {categories.map((item) => (
                    <button
                      key={item}
                      aria-pressed={category === item && !favoritesOnly}
                      className={
                        category === item && !favoritesOnly ? "selected" : ""
                      }
                      onClick={() => {
                        setCategory(item);
                        setFavoritesOnly(false);
                      }}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <label className="sort-control">
                  <SlidersHorizontal size={16} />
                  <span className="sr-only">Эрэмбэлэх</span>
                  <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value as Sort)}
                  >
                    <option value="featured">Онцлох сонголт</option>
                    <option value="price-asc">Үнэ: багаас их</option>
                    <option value="price-desc">Үнэ: ихээс бага</option>
                  </select>
                  <ChevronDown size={13} />
                </label>
              </div>
              <div className="search-row">
                <span className="result-count" aria-live="polite">
                  {favoritesOnly ? "Хадгалсан · " : ""}
                  {visible.length} сонголт
                </span>
                <button
                  className="mobile-favorites-filter"
                  aria-pressed={favoritesOnly}
                  onClick={() => {
                    setFavoritesOnly((value) => !value);
                    setCategory("Бүгд");
                    setQuery("");
                  }}
                >
                  <Heart
                    size={13}
                    fill={favoritesOnly ? "currentColor" : "none"}
                  />
                  Хадгалсан ({favorites.length})
                </button>
                {favoritesOnly && (
                  <button
                    className="text-link"
                    onClick={() => setFavoritesOnly(false)}
                  >
                    Бүгдийг харах <X size={14} />
                  </button>
                )}
              </div>
              {visible.length > 0 ? (
                <div className="product-grid">
                  {visible.map((product) => (
                    <article className="product-card" key={product.id}>
                      <div
                        className="product-image"
                        style={{ backgroundColor: product.color }}
                      >
                        <button
                          className="product-image-button"
                          onClick={() => setSelected(product)}
                          aria-label={`${product.name} дэлгэрэнгүй`}
                        >
                          <img
                            src={product.image}
                            alt={`${product.name} — загвар зураг`}
                            loading="lazy"
                            width="650"
                            height="760"
                          />
                        </button>
                        {product.tag && (
                          <span className="product-tag">{product.tag}</span>
                        )}
                        <button
                          className={`favorite-button ${favorites.includes(product.id) ? "saved" : ""}`}
                          aria-label={`${product.name} хадгалах`}
                          aria-pressed={favorites.includes(product.id)}
                          onClick={() => toggleFavorite(product)}
                        >
                          <Heart
                            size={18}
                            fill={
                              favorites.includes(product.id)
                                ? "currentColor"
                                : "none"
                            }
                          />
                        </button>
                        <span className="sample-label">ЗАГВАР ЗУРАГ</span>
                        <button
                          className="quick-add"
                          onClick={() => addToCart(product)}
                        >
                          <Plus size={16} /> Сагсанд нэмэх
                        </button>
                      </div>
                      <div className="product-info">
                        <span className="product-subtitle">
                          {product.subtitle}
                        </span>
                        <button
                          className="product-name"
                          onClick={() => setSelected(product)}
                        >
                          {product.name}
                        </button>
                        <div className="product-price">
                          <strong>{money(product.price)}</strong>
                          <span>{product.size} · Жишээ үнэ</span>
                          <button
                            className="mobile-add"
                            aria-label={`${product.name} сагсанд нэмэх`}
                            onClick={() => addToCart(product)}
                          >
                            <Plus size={18} />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <Search size={36} strokeWidth={1} />
                  <h3>
                    {favoritesOnly
                      ? "Дуртай сонголтоо хадгалаарай"
                      : "Тохирох бүтээгдэхүүн олдсонгүй"}
                  </h3>
                  <p>
                    {favoritesOnly
                      ? "Бүтээгдэхүүний зүрхэн дээр дарж энд хадгалах боломжтой."
                      : "Өөр нэрээр хайх эсвэл ангиллаа өөрчлөөд үзээрэй."}
                  </p>
                  <button
                    className="button button-blue"
                    onClick={() => {
                      setQuery("");
                      setCategory("Бүгд");
                      setFavoritesOnly(false);
                    }}
                  >
                    Бүх сонголтыг харах <ArrowRight size={17} />
                  </button>
                </div>
              )}
              <div className="catalog-footer">
                <span>
                  <Leaf size={17} /> Бяцхан дадлаас, өөрийгөө хайрлахаас.
                </span>
                <a
                  href={MESSENGER_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  Сонголтын талаар зөвлөгөө авах <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </section>
        )}

        {!isShop && (
          <>
            <section
              id="our-story"
              className="section container story-section"
              aria-labelledby="story-title"
            >
              <div className="story-photo">
                <img
                  src="/images/story.jpg"
                  alt="Өдөр тутмын арчилгаанд цаг гаргах тайван мөчийн дүрслэл"
                  loading="lazy"
                  width="900"
                  height="1000"
                />
                <span className="story-image-note">SLOW DOWN. TAKE CARE.</span>
                <div className="story-stamp">
                  a little
                  <br />
                  <i>care</i>
                  <br />
                  goes a long way.
                </div>
              </div>
              <div className="story-copy">
                <span className="eyebrow">HELLO, WE’RE CARE U</span>
                <h2 id="story-title">
                  Халамж гэдэг
                  <br />
                  жижиг зүйлээс
                  <br />
                  <em>эхэлдэг.</em>
                </h2>
                <p>
                  Завгүй өдрүүдийн дунд өөртөө зориулах хэдхэн хором. Өглөөний
                  шинэхэн мэдрэмж, оройн тайван арчилгаа.
                </p>
                <p>
                  Care U-тэй хамт өдөр бүрийн бяцхан дадлаа өөрийгөө хайрлах цаг
                  болгоорой.
                </p>
                <div className="story-signature">
                  <img
                    src="/images/careu-logo.jpg"
                    alt="Care U — Everyday Fresh албан ёсны лого"
                    loading="lazy"
                    width="110"
                    height="110"
                  />
                  <div>
                    <strong>With care, for you.</strong>
                    <span>Care U · Everyday Fresh</span>
                  </div>
                </div>
                <a
                  className="text-link"
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Бидний өдөр тутамтай нэгдэх <ArrowUpRight size={17} />
                </a>
              </div>
            </section>

            <section className="ritual-section">
              <div className="container ritual-inner">
                <span className="ritual-flower" aria-hidden="true">
                  ✳
                </span>
                <span>YOUR DAILY REMINDER</span>
                <h2>
                  Өнөөдөр өөртөө
                  <br />
                  <em>зөөлөн хандаарай.</em>
                </h2>
                <p>
                  Бүх зүйл төгс байх албагүй. Өөртөө анхаарахад л хангалттай.
                </p>
                <a href="/shop" className="button button-cream">
                  Бяцхан халамжаа сонгох <ArrowUpRight size={18} />
                </a>
                <span className="ritual-outline" aria-hidden="true">
                  care.
                </span>
              </div>
            </section>

            <section
              id="faq"
              className="section container faq-section"
              aria-labelledby="faq-title"
            >
              <div className="faq-intro">
                <span className="eyebrow">A LITTLE HELP</span>
                <h2 id="faq-title">
                  Асуух зүйл
                  <br />
                  байна уу?
                </h2>
                <p>
                  Танд хэрэгтэй мэдээлэл,
                  <br />
                  нэг дор.
                </p>
                <a
                  href={MESSENGER_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  Бидэнтэй ярилцах <MessageCircle size={17} />
                </a>
              </div>
              <div className="faq-list">
                {faqs.map((faq, index) => (
                  <div
                    className={`faq-item ${expandedFaq === index ? "expanded" : ""}`}
                    key={faq.question}
                  >
                    <h3>
                      <button
                        aria-expanded={expandedFaq === index}
                        aria-controls={`faq-answer-${index}`}
                        onClick={() =>
                          setExpandedFaq((current) =>
                            current === index ? null : index,
                          )
                        }
                      >
                        {faq.question}
                        {expandedFaq === index ? (
                          <Minus size={18} />
                        ) : (
                          <Plus size={18} />
                        )}
                      </button>
                    </h3>
                    <div
                      id={`faq-answer-${index}`}
                      hidden={expandedFaq !== index}
                    >
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        <section id="contact" className="contact-band">
          <div className="container contact-inner">
            <div>
              <span className="eyebrow">LET’S STAY IN TOUCH</span>
              <h2>Танд туслахдаа таатай байна.</h2>
              <p>Нэр төрөл, үнэ, хүргэлтээ бидэнтэй ярилцаарай.</p>
            </div>
            <div className="contact-actions">
              <a
                className="button button-blue"
                href={MESSENGER_URL}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} /> Зурвас бичих{" "}
                <ArrowUpRight size={17} />
              </a>
              <a href={`tel:+976${PHONE}`} className="contact-phone">
                7272 9909 <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Brand light />
            <p>
              Өдөр бүрийн бяцхан халамж.
              <br />
              Everyday fresh. Everyday you.
            </p>
            <a
              className="social-link"
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
            >
              Facebook <ArrowUpRight size={15} />
            </a>
          </div>
          <div>
            <h3>Дэлгүүр</h3>
            {categories.slice(1).map((item) => (
              <button key={item} onClick={() => chooseCategory(item)}>
                {item}
              </button>
            ))}
          </div>
          <div>
            <h3>Care U</h3>
            <a href="/#our-story">Бидний тухай</a>
            <a href="/#faq">Түгээмэл асуулт</a>
            <a href="#contact">Холбоо барих</a>
            <a href="/shop">Шинэ дэлгүүрийн танилцуулга</a>
          </div>
          <div className="footer-contact">
            <h3>Хамтдаа сонгоё</h3>
            <a href={`tel:+976${PHONE}`}>
              <Phone size={16} /> 7272 9909
            </a>
            <a href={MESSENGER_URL} target="_blank" rel="noreferrer">
              <MessageCircle size={16} /> Messenger
            </a>
            <p>
              Үнэ, нөөц болон хүргэлтийн
              <br />
              нөхцөлийг лавлан баталгаажуулаарай.
            </p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Care U. Everyday Fresh.</span>
          <span>
            Made with care <Heart size={12} />
          </span>
          <a href="#home">
            Дээш очих <ArrowDown size={13} className="up-arrow" />
          </a>
        </div>
      </footer>

      {selected && (
        <Modal
          title="Таны бяцхан халамж"
          onClose={() => setSelected(null)}
          className="product-modal"
        >
          <div className="product-detail">
            <div className="detail-image">
              <img
                src={selected.image}
                alt={`${selected.name} — загвар зураг`}
                width="650"
                height="760"
              />
              <span>Загвар зураг</span>
            </div>
            <div className="detail-copy">
              <span className="eyebrow">{selected.subtitle}</span>
              <h3>{selected.name}</h3>
              <p>
                {selected.category} · {selected.size}
              </p>
              <strong className="detail-price">
                {money(selected.price)} <small>Жишээ үнэ</small>
              </strong>
              <p className="detail-notice">
                Энэ нь дизайны загвар бүтээгдэхүүн. Бодит бүтээгдэхүүн,
                найрлага, хэмжээ, үнэ болон нөөцийг Care U-ээс лавлана уу.
              </p>
              <button
                className="button button-blue"
                onClick={() => addToCart(selected)}
              >
                <ShoppingBag size={18} /> Жишээ сагсанд нэмэх
              </button>
              <a
                href={MESSENGER_URL}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Бодит сонголтоо лавлах <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </Modal>
      )}

      {cartOpen && (
        <Modal
          title="Таны сагс"
          onClose={() => setCartOpen(false)}
          className="cart-modal"
        >
          <p className="cart-preview-note">
            <Sparkles size={16} /> Танилцуулгын сагс · Бодит захиалга үүсэхгүй.
          </p>
          {cart.length === 0 ? (
            <div className="empty-state">
              <ShoppingBag size={42} strokeWidth={1} />
              <h3>Бяцхан халамжаа сонгоорой</h3>
              <p>Таны сагс одоогоор хоосон байна.</p>
              <button
                className="button button-blue"
                onClick={() => {
                  setCartOpen(false);
                  if (!isShop) {
                    window.location.assign("/shop");
                    return;
                  }
                  document
                    .getElementById("catalog")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Дэлгүүр хэсэх <ArrowRight size={17} />
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => {
                  const product = products.find(
                    (product) => product.id === item.id,
                  );
                  if (!product) return null;
                  return (
                    <div className="cart-item" key={item.id}>
                      <img
                        src={product.image}
                        alt={`${product.name} загвар зураг`}
                        width="90"
                        height="110"
                      />
                      <div className="cart-item-info">
                        <h3>{product.name}</h3>
                        <span>{product.size} · Жишээ үнэ</span>
                        <strong>{money(product.price * item.quantity)}</strong>
                        <div className="quantity-control">
                          <button
                            aria-label={`${product.name} тоог хасах`}
                            onClick={() =>
                              setCart((current) =>
                                changeQuantity(current, item.id, -1),
                              )
                            }
                          >
                            <Minus size={14} />
                          </button>
                          <output aria-label={`${product.name} тоо ширхэг`}>
                            {item.quantity}
                          </output>
                          <button
                            disabled={item.quantity >= MAX_QUANTITY}
                            aria-label={`${product.name} тоог нэмэх`}
                            onClick={() =>
                              setCart((current) =>
                                changeQuantity(current, item.id, 1),
                              )
                            }
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      <button
                        className="icon-button remove-item"
                        aria-label={`${product.name} сагснаас хасах`}
                        onClick={() =>
                          setCart((current) =>
                            current.filter((entry) => entry.id !== item.id),
                          )
                        }
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className="cart-summary">
                <div>
                  <span>Бүтээгдэхүүний жишээ дүн</span>
                  <strong>{money(cartSubtotal(cart))}</strong>
                </div>
                <p>
                  <Package size={16} /> Бодит үнэ, нөөц болон хүргэлтийн
                  төлбөрөө зөвлөхтэй тохироорой.
                </p>
                <DeliveryInfo
                  area={deliveryArea}
                  onAreaChange={setDeliveryArea}
                />
                <PaymentInfo />
                <ReceiptInfo />
                <InquirySummary cart={cart} area={deliveryArea} />
                <a
                  className="button button-blue"
                  href={MESSENGER_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} /> Захиалгын талаар лавлах{" "}
                  <ChevronRight size={18} />
                </a>
                <a className="text-link" href={`tel:+976${PHONE}`}>
                  <Phone size={16} /> 7272 9909
                </a>
              </div>
            </>
          )}
        </Modal>
      )}
      <div
        className={`toast ${toast ? "visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast && (
          <>
            <Check size={17} />
            {toast}
          </>
        )}
      </div>
    </>
  );
}
