import { Trash2, Plus, Minus, ShoppingCart, Loader2, ShieldCheck } from "lucide-react"
// No changes needed here as CartItem type is already imported and used correctly
import { CartItem } from "@/types/pos-types"

interface CartSidebarProps {
  items: CartItem[]
  onUpdateQuantity: (id: number, delta: number) => void
  onRemove: (id: number) => void
  onCheckout: () => void
  isProcessing: boolean
}

export function CartSidebar({ items, onUpdateQuantity, onRemove, onCheckout, isProcessing }: CartSidebarProps) {
  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0)
  const tax = subtotal * 0.12 // Philippine VAT is 12%
  const total = subtotal + tax

  // Helper for Peso formatting
  const formatPHP = (amount: number) => {
    return "₱" + amount.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  return (
    <div className="flex h-full flex-col bg-white border-l border-slate-200 dark:bg-slate-900 dark:border-slate-800">
      <div className="flex items-center justify-between border-b border-slate-100 p-6 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-white shadow-md dark:bg-white dark:text-slate-900">
            <ShoppingCart className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-950 leading-tight dark:text-slate-50">Order Queue</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest dark:text-slate-400">{items.length} Components</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/30 dark:bg-slate-950/50">
        {items.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center opacity-40">
            <ShoppingCart className="h-12 w-12 text-slate-300 mb-2 dark:text-slate-600" />
            <p className="font-bold text-slate-900 dark:text-slate-100">Queue is empty</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="group relative flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm hover:border-blue-200 transition-all dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-blue-500">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm dark:text-slate-200">{item.name}</h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight dark:text-slate-500">{formatPHP(Number(item.price))} ea</p>
                </div>
                <p className="font-bold text-slate-950 text-sm dark:text-slate-100">{formatPHP(Number(item.price) * item.quantity)}</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-900">
                  <button onClick={() => onUpdateQuantity(item.id, -1)} disabled={isProcessing} className="flex h-6 w-6 items-center justify-center rounded bg-white text-slate-600 shadow-sm hover:text-blue-600 disabled:opacity-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-blue-400"><Minus className="h-3 w-3" /></button>
                  <span className="flex w-8 items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-300">{item.quantity}</span>
                  <button onClick={() => onUpdateQuantity(item.id, 1)} disabled={isProcessing} className="flex h-6 w-6 items-center justify-center rounded bg-white text-slate-600 shadow-sm hover:text-blue-600 disabled:opacity-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-blue-400"><Plus className="h-3 w-3" /></button>
                </div>
                <button onClick={() => onRemove(item.id)} disabled={isProcessing} className="p-1.5 text-slate-300 hover:text-red-500 transition-colors disabled:opacity-50 dark:text-slate-600 dark:hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="border-t border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-2 mb-6 text-sm">
          <div className="flex justify-between text-slate-500 font-medium uppercase text-[10px] tracking-widest dark:text-slate-400">
            <span>Subtotal</span>
            <span>{formatPHP(subtotal)}</span>
          </div>
          <div className="flex justify-between text-slate-500 font-medium uppercase text-[10px] tracking-widest dark:text-slate-400">
            <span>VAT (12%)</span>
            <span>{formatPHP(tax)}</span>
          </div>
          <div className="flex justify-between border-t border-slate-100 pt-4 mt-2 dark:border-slate-800">
            <span className="text-lg font-black text-slate-950 uppercase tracking-tighter dark:text-slate-100">Total Amount</span>
            <span className="text-2xl font-black text-blue-600 tracking-tight dark:text-blue-400">{formatPHP(total)}</span>
          </div>
        </div>

        <button
          onClick={onCheckout}
          disabled={items.length === 0 || isProcessing}
          className="w-full flex items-center justify-center gap-2 rounded-lg bg-slate-950 py-4 text-xs font-black uppercase tracking-[0.2em] text-white shadow-xl transition-all hover:bg-blue-600 active:scale-[0.98] disabled:bg-slate-200 disabled:cursor-not-allowed dark:disabled:bg-slate-800 dark:disabled:text-slate-400"
        >
          {isProcessing ? (
             <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
             <><ShieldCheck className="h-4 w-4" /> <span>Finalize Order</span></>
          )}
        </button>
      </div>
    </div>
  )
}