// frontend/app/loading.tsx
import { Cpu, Loader2 } from "lucide-react"

export default function Loading() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-slate-950 text-white">
      <div className="relative mb-8">
        <div className="absolute inset-0 animate-ping rounded-full bg-blue-500/20" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
          <Cpu className="h-10 w-10 text-blue-600 animate-pulse" />
        </div>
      </div>

      <div className="space-y-2 text-center">
        <h2 className="text-xl font-black uppercase tracking-[0.3em] text-white">
          CLACK & CO.
        </h2>
        <div className="flex items-center justify-center gap-2 text-slate-500 font-mono text-xs uppercase tracking-widest">
          <Loader2 className="h-3 w-3 animate-spin" />
          Initializing Workspace...
        </div>
      </div>
    </div>
  )
}