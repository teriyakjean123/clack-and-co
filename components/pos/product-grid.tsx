import { Product } from "@prisma/client"
import { Plus, Search, Grid } from "lucide-react"
import { useState } from "react"
import { TransformedProduct } from "@/types/pos-types"

interface ProductGridProps {
  products: TransformedProduct[]
  onAddToCart: (product: TransformedProduct) => void
}

export function ProductGrid({ products, onAddToCart }: ProductGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    ...Array.from(new Set(products.map((p) => p.category || "Other"))),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const formatPHP = (amount: number) => {
    return (
      "₱" +
      amount.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  };

  return (
    <div className="flex h-full flex-col bg-slate-50">
      <div className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight text-slate-950 underline decoration-blue-500 decoration-2 underline-offset-4">
            CLACK & CO.
          </h2>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search components..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-4 text-sm outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
            />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? "bg-slate-950 text-white shadow-lg"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 pb-24">
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => onAddToCart(product)}
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-blue-600 hover:shadow-xl"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-700 font-mono text-lg font-bold transition-colors group-hover:bg-blue-600 group-hover:text-white">
                {product.name.substring(0, 2).toUpperCase()}
              </div>

              <div className="space-y-1">
                <h3 className="font-bold leading-tight text-slate-900 line-clamp-2">
                  {product.name}
                </h3>
                <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <Grid size={10} />
                  {product.category || "Item"}
                </span>
              </div>

              <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-3">
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-slate-400">
                    Price
                  </span>
                  <span className="text-lg font-bold text-slate-950">
                    {formatPHP(Number(product.price))}
                  </span>
                </div>
                <div
                  className={`text-[10px] font-bold ${product.stock < 10 ? "text-orange-600" : "text-slate-400"}`}
                >
                  {product.stock} units
                </div>
              </div>

              <div className="absolute right-3 top-3 rounded-full bg-blue-600 p-1.5 text-white opacity-0 shadow-lg transition-all group-hover:opacity-100 transform group-hover:scale-110">
                <Plus className="h-4 w-4" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}