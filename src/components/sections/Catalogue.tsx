"use client";

import { useState, useEffect } from "react";
import { PRODUCT_GROUPS, type Product, searchProducts, quoteMessage, type QuoteLine } from "@/lib/catalogue";
import { SHOP_INFO } from "@/lib/constants";

export function Catalogue() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  useEffect(() => { const controller = new AbortController(); fetch("/api/catalogue", { signal: controller.signal, cache: "no-store" }).then(response => { if (!response.ok) throw new Error("Catalogue unavailable"); return response.json(); }).then(data => { if (!Array.isArray(data)) throw new Error("Invalid catalogue"); setProducts(data); }).catch(error => { if (error.name !== "AbortError") setLoadError(true); }).finally(() => { if (!controller.signal.aborted) setLoading(false); }); return () => controller.abort(); }, []);
  const brands = [...new Set(products.flatMap(p => p.brand ? [p.brand] : []))].sort();
  const [group, setGroup] = useState("all");
  const [brand, setBrand] = useState("all");
  const [lines, setLines] = useState<QuoteLine[]>([]);
  const [note, setNote] = useState("");
  const [limit, setLimit] = useState(12);
  const results = searchProducts(query, group, brand, products);
  const count = lines.length;
  const change = (id: string, quantity: number) => {
    setLines((old) => {
      const next = old.filter((line) => line.id !== id);
      if (quantity > 0) {
        const index = old.findIndex((line) => line.id === id);
        next.splice(index < 0 ? next.length : index, 0, { id, quantity: Math.min(999, quantity) });
      }
      return next;
    });
  };
  const phone = SHOP_INFO.whatsapp.replace(/\D/g, "");
  const whatsapp = "https://wa.me/" + phone + "?text=" + encodeURIComponent(quoteMessage(lines, note, products));

  return (
    <section id="catalogue" className="bg-white py-16 sm:py-20 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-wider text-orange-600">Find the right product</p>
        <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">Product catalogue</h2>
        <p className="mt-3 max-w-2xl text-slate-600">Search for products, select your items and send a single WhatsApp quotation request. Prices, sizes and availability will be confirmed by the store.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_200px_180px]">
          <label className="block text-sm font-semibold text-slate-800">
            Search products
            <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setLimit(12); }} placeholder="e.g. Fevicol, pipe, padlock" className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-normal focus:ring-2 focus:ring-blue-600"/>
          </label>
          <label className="block text-sm font-semibold text-slate-800">
            Category
            <select value={group} onChange={(e) => { setGroup(e.target.value); setLimit(12); }} className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base font-normal">
              <option value="all">All categories</option>
              {PRODUCT_GROUPS.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
          <label className="block text-sm font-semibold text-slate-800">Brand<select value={brand} onChange={(e) => { setBrand(e.target.value); setLimit(12); }} className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base font-normal"><option value="all">All brands</option>{brands.map((b) => <option key={b}>{b}</option>)}</select></label>
        </div>
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <p role="status" className="text-sm text-slate-600">{loading ? "Loading catalogue…" : loadError ? "Catalogue temporarily unavailable" : `${results.length} matching products`}</p>
              <a href="#quote-basket" className="rounded-lg bg-blue-800 px-3 py-2 text-sm font-semibold text-white">Quote list ({count})</a>
            </div>
            {!loading && !loadError && results.length === 0 && <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center"><p className="font-semibold">No matching products</p><p className="mt-2 text-sm text-slate-600">Try another name or ask the store directly.</p><button type="button" onClick={() => { setQuery(""); setGroup("all"); setBrand("all"); setLimit(12); }} className="mt-4 underline text-blue-800">Clear filters</button></div>}
            {loadError && <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">Please refresh the page or contact the store directly for product details.</div>}
            <div className="grid gap-3 sm:grid-cols-2">
              {results.slice(0, limit).map((p) => {
                const quantity = lines.find((line) => line.id === p.id)?.quantity ?? 0;
                return (
                  <article key={p.id} className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-4">
                    {p.photo && <img src={p.photo} alt={p.name} loading="lazy" width="320" height="200" className="mb-3 h-44 w-full rounded-lg bg-white object-contain" />}
                    <p className="text-xs font-semibold uppercase tracking-wide text-orange-700">{PRODUCT_GROUPS.find(([id]) => id === p.group)?.[1]}</p>
                    <h3 className="mt-2 text-lg font-bold text-slate-900">{p.name}</h3>
                    {p.brand && <p className="mt-2 text-xs font-bold text-slate-700">{p.brand}</p>}
                    {p.sizes && p.sizes.length > 0 && <div className="mt-2 flex flex-wrap gap-1">{p.sizes.map((size) => <span key={size} className="rounded border border-slate-200 bg-white px-2 py-1 text-xs">{size}</span>)}</div>}
                    <p className="mt-2 flex-1 text-sm text-slate-600">{p.details}</p>
                    <p className="mt-3 text-xs text-slate-500">Unit: {p.unit} · Enquire for price</p>
                    <button type="button" onClick={() => change(p.id, quantity + 1)} disabled={quantity >= 999} className="mt-4 min-h-11 rounded-lg bg-blue-800 px-3 py-2 font-semibold text-white hover:bg-blue-900 disabled:opacity-50">{quantity ? "Add more (" + quantity + ")" : "Add to quote"}</button>
                  </article>
                );
              })}
            </div>
            {results.length > limit && <button type="button" onClick={() => setLimit((n) => n + 12)} className="mt-5 w-full rounded-xl border border-slate-300 py-3 font-semibold text-blue-800">Show more products</button>}
          </div>
          <aside id="quote-basket" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <h3 className="text-xl font-bold text-slate-900">Your quotation list</h3>
            <p className="mt-1 text-sm text-slate-600">No payment is required. This is an enquiry only.</p>
            {count === 0 ? <p className="mt-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">Add products to get started.</p> : <ul className="mt-4 divide-y divide-slate-200">
              {lines.map(({ id, quantity }) => {
                const p = products.find((product) => product.id === id);
                if (!p) return null;
                return <li key={id} className="py-3">
                  <p className="font-semibold text-slate-900">{p.name}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <button type="button" aria-label={"Decrease " + p.name} onClick={() => change(id, quantity - 1)} className="h-10 w-10 rounded-lg border border-slate-300 font-bold">−</button>
                    <span aria-live="polite" className="min-w-12 text-center text-sm">{quantity} {p.unit}</span>
                    <button type="button" aria-label={"Increase " + p.name} onClick={() => change(id, quantity + 1)} disabled={quantity >= 999} className="h-10 w-10 rounded-lg border border-slate-300 font-bold disabled:opacity-50">+</button>
                    <button type="button" onClick={() => change(id, 0)} aria-label={"Remove " + p.name} className="ml-auto min-h-10 text-sm font-medium text-red-700">Remove</button>
                  </div>
                </li>;
              })}
            </ul>}
            <label className="mt-4 block text-sm font-semibold">Required size / additional details
              <textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} rows={3} placeholder="e.g. 2 inch PVC pipe, 10 ft" className="mt-1 w-full rounded-lg border border-slate-300 p-3 font-normal"/>
            </label>
            {count > 0 ? <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-4 block rounded-xl bg-green-700 px-4 py-3 text-center font-bold text-white hover:bg-green-800">Request quote on WhatsApp</a> : <button type="button" disabled className="mt-4 w-full rounded-xl bg-slate-200 px-4 py-3 font-semibold text-slate-600">Request quote on WhatsApp</button>}
            <p className="mt-3 text-xs text-slate-500">Your message opens in WhatsApp for you to review and send. Nothing is submitted automatically.</p>
            {count > 0 && <button type="button" onClick={() => { setLines([]); setNote(""); }} className="mt-3 text-sm text-slate-600 underline">Clear list</button>}
          </aside>
        </div>
      </div>
    </section>
  );
}
