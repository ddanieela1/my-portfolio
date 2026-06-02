import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
          <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <section className="w-full max-w-5xl rounded-[2rem] border border-slate-700/80 bg-slate-900/90 p-8 shadow-[0_40px_120px_-40px_rgba(15,23,42,0.9)] backdrop-blur-xl sm:p-12">
        <div className="flex flex-col gap-8">
          <div className="space-y-4">
            <p className="inline-flex rounded-full bg-indigo-500/15 px-4 py-1 text-sm font-semibold uppercase tracking-[0.3em] text-indigo-200">
              Tailwind test
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Tailwind styling is working
            </h1>
            <p className="max-w-2xl text-slate-400 sm:text-lg">
              This demo uses Tailwind utilities for layout, spacing, typography, and hover states.
              Resize the browser and hover the button to confirm the style engine is active.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <article className="rounded-3xl border border-slate-700/90 bg-slate-800/80 p-5 shadow-lg shadow-slate-950/20">
              <h2 className="text-xl font-semibold text-white">Responsive card</h2>
              <p className="mt-2 text-slate-400">Uses Tailwind's responsive grid and spacing utilities.</p>
            </article>
            <article className="rounded-3xl border border-slate-700/90 bg-slate-800/80 p-5 shadow-lg shadow-slate-950/20">
              <h2 className="text-xl font-semibold text-white">Hover states</h2>
              <p className="mt-2 text-slate-400">Buttons, cards, and text all respond to Tailwind utility classes.</p>
            </article>
            <article className="rounded-3xl border border-slate-700/90 bg-slate-800/80 p-5 shadow-lg shadow-slate-950/20">
              <h2 className="text-xl font-semibold text-white">Modern UI</h2>
              <p className="mt-2 text-slate-400">Gradient backgrounds and rounded corners are easy with Tailwind.</p>
            </article>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-slate-400">Ready to build more components with Tailwind?</p>
            </div>
            <button className="rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-8 py-3 text-sm font-semibold text-white shadow-2xl shadow-fuchsia-500/20 transition duration-300 hover:scale-[1.02] hover:shadow-fuchsia-500/40">
              Try Tailwind
            </button>
          </div>
        </div>
      </section>
    </main>
    </>
  )
}

export default App
