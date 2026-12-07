import { useEffect, useMemo, useState } from "react";
import ProductArt from "./ProductArt";
import { CATEGORIES, PRODUCTS, findProduct } from "./products";

const money = (n) => "$" + n.toFixed(2).replace(/\.00$/, "");
const SHIPPING_FREE_FROM = 100;
const THEMES = [{ id: "linen", label: "Linen" }, { id: "midnight", label: "Midnight" }, { id: "sage", label: "Sage" }];

/* Tiny hash router: #/, #/shop, #/product/<id>, #/cart, #/checkout, #/done */
function useRoute() {
  const read = () => (location.hash.replace(/^#/, "") || "/").split("/").filter(Boolean);
  const [parts, setParts] = useState(read);
  useEffect(() => {
    const on = () => { setParts(read()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return parts;
}

function useStored(key, initial) {
  const [value, setValue] = useState(() => { try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; } });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ } }, [key, value]);
  return [value, setValue];
}

export default function App() {
  const [page, param] = useRoute();
  const [cart, setCart] = useStored("maison-cart", []);
  const [theme, setTheme] = useStored("maison-theme", "linen");
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  const count = cart.reduce((n, i) => n + i.qty, 0);
  const add = (id, variant, qty = 1) => setCart((c) => {
    const found = c.find((i) => i.id === id && i.variant === variant);
    return found ? c.map((i) => (i === found ? { ...i, qty: i.qty + qty } : i)) : [...c, { id, variant, qty }];
  });
  const setQty = (index, qty) => setCart((c) => (qty <= 0 ? c.filter((_, i) => i !== index) : c.map((it, i) => (i === index ? { ...it, qty } : it))));

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-page/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4 sm:px-6">
          <a href="#/" className="font-display text-2xl tracking-wide">Maison</a>
          <nav aria-label="Main" className="flex gap-5 text-sm">
            <a href="#/shop" className={page === "shop" ? "underline underline-offset-8" : "text-muted hover:text-ink"}>Shop all</a>
            {CATEGORIES.slice(0, 3).map((c) => <a key={c} href={`#/shop/${c}`} className="hidden text-muted hover:text-ink sm:inline">{c}</a>)}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <label htmlFor="theme" className="sr-only">Store theme</label>
            <select id="theme" value={theme} onChange={(e) => setTheme(e.target.value)} className="min-h-10 rounded-full border border-line bg-card px-3 text-sm text-ink">
              {THEMES.map((t) => <option key={t.id} value={t.id}>Theme: {t.label}</option>)}
            </select>
            <a href="#/cart" className="flex min-h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-page" aria-label={`Cart, ${count} items`}>Cart <span className="rounded-full bg-page px-1.5 text-xs text-ink">{count}</span></a>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {(!page || page === "") && <Home />}
        {page === "shop" && <Shop category={param} />}
        {page === "product" && <Product id={param} onAdd={add} />}
        {page === "cart" && <Cart cart={cart} setQty={setQty} />}
        {page === "checkout" && <Checkout cart={cart} onPlace={(order) => { setLastOrder(order); setCart([]); location.hash = "#/done"; }} />}
        {page === "done" && <Done order={lastOrder} />}
      </main>

      <footer className="border-t border-line py-6 text-center text-sm text-muted">Maison is a fictional store · Concept project by Riska Nanda Istiqomah · No real payments</footer>
    </div>
  );
}

function ProductCard({ p }) {
  return (
    <a href={`#/product/${p.id}`} className="group block">
      <ProductArt art={p.art} tone={p.variants[0].tone} className="aspect-[4/5] rounded-2xl transition group-hover:opacity-90" />
      <div className="mt-3 flex justify-between gap-3"><h3 className="font-medium">{p.name}</h3><span>{money(p.price)}</span></div>
      <p className="text-sm text-muted">{p.category} · {p.variants.length} {p.variants.length === 1 ? "colour" : "colours"}</p>
    </a>
  );
}

/* ---------- Home ---------- */
function Home() {
  return (
    <>
      <section className="grid items-center gap-8 rounded-3xl bg-card p-6 sm:p-12 md:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[.2em] text-accent">Autumn edit</p>
          <h1 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">Slow-made things for everyday rooms.</h1>
          <p className="mt-5 max-w-md text-muted">Stoneware, linen and warm light from small studios. Free shipping over {money(SHIPPING_FREE_FROM)}.</p>
          <a href="#/shop" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-accent px-7 font-medium text-accent-ink">Shop the edit</a>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <ProductArt art="vase" tone="#E9E1D4" className="aspect-square rounded-2xl" />
          <ProductArt art="lamp" tone="#D8C6AE" className="mt-10 aspect-square rounded-2xl" />
          <ProductArt art="mug" tone="#C9D8D9" className="-mt-10 aspect-square rounded-2xl" />
          <ProductArt art="throw" tone="#D9A88C" className="aspect-square rounded-2xl" />
        </div>
      </section>
      <section className="mt-14">
        <h2 className="font-display text-3xl">Shop by room</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CATEGORIES.map((c) => (
            <a key={c} href={`#/shop/${c}`} className="rounded-2xl border border-line bg-card p-5 hover:border-ink"><span className="font-medium">{c}</span><span className="block text-sm text-muted">{PRODUCTS.filter((p) => p.category === c).length} {PRODUCTS.filter((p) => p.category === c).length === 1 ? "item" : "items"}</span></a>
          ))}
        </div>
      </section>
      <section className="mt-14">
        <div className="flex items-end justify-between"><h2 className="font-display text-3xl">Best sellers</h2><a href="#/shop" className="text-sm underline">View all</a></div>
        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">{PRODUCTS.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>
    </>
  );
}

/* ---------- Listing ---------- */
function Shop({ category }) {
  const [sort, setSort] = useState("featured");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    let l = PRODUCTS.filter((p) => (!category || p.category === category) && p.name.toLowerCase().includes(q.trim().toLowerCase()));
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "rating") l = [...l].sort((a, b) => b.rating - a.rating);
    return l;
  }, [category, sort, q]);

  return (
    <>
      <h1 className="font-display text-4xl">{category || "All products"}</h1>
      <div className="mt-5 flex flex-wrap gap-2">
        <a href="#/shop" aria-current={!category ? "page" : undefined} className={`rounded-full border px-4 py-2 text-sm ${!category ? "border-ink bg-ink text-page" : "border-line"}`}>All</a>
        {CATEGORIES.map((c) => <a key={c} href={`#/shop/${c}`} aria-current={category === c ? "page" : undefined} className={`rounded-full border px-4 py-2 text-sm ${category === c ? "border-ink bg-ink text-page" : "border-line"}`}>{c}</a>)}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor="search">Search products</label>
        <input id="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="min-h-11 flex-1 rounded-full border border-line bg-card px-4 text-sm" />
        <label className="flex items-center gap-2 text-sm text-muted">Sort
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="min-h-11 rounded-full border border-line bg-card px-3 text-ink">
            <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option>
          </select>
        </label>
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">{list.length} products</p>
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
    </>
  );
}

/* ---------- Product detail ---------- */
function Product({ id, onAdd }) {
  const p = findProduct(id);
  const [variant, setVariant] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  if (!p) return <p>Product not found. <a href="#/shop" className="underline">Back to shop</a></p>;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <ProductArt art={p.art} tone={p.variants[variant].tone} className="aspect-square rounded-3xl" />
      <div>
        <a href={`#/shop/${p.category}`} className="text-sm text-muted underline">{p.category}</a>
        <h1 className="mt-2 font-display text-4xl">{p.name}</h1>
        <p className="mt-2 text-2xl">{money(p.price)}</p>
        <p className="mt-1 text-sm text-muted">★ {p.rating} average rating</p>
        <p className="mt-5 max-w-md text-muted">{p.desc}</p>
        <fieldset className="mt-6">
          <legend className="mb-2 text-sm font-medium">Colour: {p.variants[variant].name}</legend>
          <div className="flex gap-2">
            {p.variants.map((v, i) => (
              <button key={v.name} type="button" onClick={() => setVariant(i)} aria-pressed={i === variant} aria-label={v.name}
                className={`h-11 w-11 rounded-full border-2 ${i === variant ? "border-ink" : "border-line"}`} style={{ background: v.tone }} />
            ))}
          </div>
        </fieldset>
        <div className="mt-6 flex flex-wrap gap-3">
          <div className="flex items-center rounded-full border border-line">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-12 w-12 text-lg" aria-label="Decrease quantity">−</button>
            <span className="w-8 text-center" aria-live="polite">{qty}</span>
            <button type="button" onClick={() => setQty((q) => Math.min(10, q + 1))} className="h-12 w-12 text-lg" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" onClick={() => { onAdd(p.id, p.variants[variant].name, qty); setAdded(true); }} className="min-h-12 flex-1 rounded-full bg-accent px-6 font-medium text-accent-ink">Add to cart</button>
        </div>
        <p role="status" className="mt-3 min-h-6 text-sm">{added && <>Added to cart · <a href="#/cart" className="underline">View cart</a></>}</p>
      </div>
    </div>
  );
}

/* ---------- Cart ---------- */
function totals(cart) {
  const subtotal = cart.reduce((s, i) => s + (findProduct(i.id)?.price ?? 0) * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= SHIPPING_FREE_FROM ? 0 : 8;
  return { subtotal, shipping, total: subtotal + shipping };
}

function Summary({ cart }) {
  const t = totals(cart);
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{money(t.subtotal)}</dd></div>
      <div className="flex justify-between"><dt className="text-muted">Shipping</dt><dd>{t.shipping ? money(t.shipping) : "Free"}</dd></div>
      <div className="flex justify-between border-t border-line pt-2 text-base font-semibold"><dt>Total</dt><dd>{money(t.total)}</dd></div>
    </dl>
  );
}

function Cart({ cart, setQty }) {
  if (cart.length === 0) return <div className="py-16 text-center"><h1 className="font-display text-4xl">Your cart is empty</h1><a href="#/shop" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-accent px-7 text-accent-ink">Start shopping</a></div>;
  const { subtotal } = totals(cart);
  return (
    <div className="grid gap-8 md:grid-cols-[1fr_340px]">
      <div>
        <h1 className="font-display text-4xl">Cart</h1>
        <ul className="mt-6 divide-y divide-line">
          {cart.map((item, i) => {
            const p = findProduct(item.id);
            const v = p.variants.find((x) => x.name === item.variant) ?? p.variants[0];
            return (
              <li key={i} className="flex gap-4 py-4">
                <ProductArt art={p.art} tone={v.tone} className="h-24 w-20 shrink-0 rounded-xl" />
                <div className="flex-1">
                  <div className="flex justify-between gap-3"><a href={`#/product/${p.id}`} className="font-medium">{p.name}</a><span>{money(p.price * item.qty)}</span></div>
                  <p className="text-sm text-muted">{item.variant}</p>
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <button type="button" onClick={() => setQty(i, item.qty - 1)} className="h-9 w-9 rounded-full border border-line" aria-label={`Decrease ${p.name}`}>−</button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => setQty(i, item.qty + 1)} className="h-9 w-9 rounded-full border border-line" aria-label={`Increase ${p.name}`}>+</button>
                    <button type="button" onClick={() => setQty(i, 0)} className="ml-3 text-muted underline">Remove</button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <aside className="h-fit rounded-2xl bg-card p-6">
        {subtotal < SHIPPING_FREE_FROM && <p className="mb-4 text-sm text-muted">Add {money(SHIPPING_FREE_FROM - subtotal)} more for free shipping.</p>}
        <Summary cart={cart} />
        <a href="#/checkout" className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-accent font-medium text-accent-ink">Checkout</a>
      </aside>
    </div>
  );
}

/* ---------- Checkout ---------- */
function Checkout({ cart, onPlace }) {
  const [f, setF] = useState({ email: "", name: "", address: "", city: "", zip: "", card: "" });
  const [errors, setErrors] = useState({});
  if (cart.length === 0) return <p>Your cart is empty. <a href="#/shop" className="underline">Shop now</a></p>;

  const rules = {
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Enter a valid email.",
    name: (v) => v.trim().length > 1 || "Enter your full name.",
    address: (v) => v.trim().length > 4 || "Enter your street address.",
    city: (v) => v.trim().length > 1 || "Enter your city.",
    zip: (v) => /^[0-9A-Za-z -]{3,10}$/.test(v.trim()) || "Enter a valid postal code.",
    card: (v) => v.replace(/\s/g, "") === "4242424242424242" || "Use the demo card 4242 4242 4242 4242."
  };
  function submit(e) {
    e.preventDefault();
    const next = {};
    Object.entries(rules).forEach(([k, rule]) => { const r = rule(f[k]); if (r !== true) next[k] = r; });
    setErrors(next);
    if (Object.keys(next).length) { document.getElementById("co-" + Object.keys(next)[0])?.focus(); return; }
    onPlace({ number: "MS-" + Math.floor(10000 + Math.random() * 89999), email: f.email, total: totals(cart).total });
  }
  const input = (k, label, props = {}) => (
    <label className="block text-sm font-medium">{label}
      <input id={"co-" + k} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!errors[k]} {...props}
        className={`mt-1 min-h-12 w-full rounded-xl border bg-card px-3 font-normal ${errors[k] ? "border-red-600" : "border-line"}`} />
      {errors[k] && <span className="mt-1 block text-xs text-red-600">{errors[k]}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-8 md:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        <h1 className="font-display text-4xl">Checkout</h1>
        {input("email", "Email", { type: "email", autoComplete: "email" })}
        {input("name", "Full name", { autoComplete: "name" })}
        {input("address", "Street address", { autoComplete: "street-address" })}
        <div className="grid grid-cols-2 gap-4">{input("city", "City", { autoComplete: "address-level2" })}{input("zip", "Postal code", { autoComplete: "postal-code" })}</div>
        {input("card", "Card number (demo: 4242 4242 4242 4242)", { inputMode: "numeric", autoComplete: "off" })}
        <p className="text-xs text-muted">This is a demo store. No payment is taken and no data leaves your browser.</p>
      </div>
      <aside className="h-fit rounded-2xl bg-card p-6">
        <h2 className="mb-4 font-medium">Order summary</h2>
        <Summary cart={cart} />
        <button type="submit" className="mt-5 min-h-12 w-full rounded-full bg-accent font-medium text-accent-ink">Place order</button>
      </aside>
    </form>
  );
}

function Done({ order }) {
  return (
    <div className="py-16 text-center">
      <h1 className="font-display text-4xl">Thank you!</h1>
      {order ? <p className="mt-4 text-muted">Order {order.number} for {money(order.total)} is confirmed. A receipt would be sent to {order.email}.</p> : <p className="mt-4 text-muted">Your order is confirmed.</p>}
      <a href="#/shop" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-accent px-7 text-accent-ink">Keep shopping</a>
    </div>
  );
}
