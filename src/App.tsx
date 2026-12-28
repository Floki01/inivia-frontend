function App() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 py-8 text-center sm:max-w-2xl sm:px-6 lg:max-w-5xl lg:px-8">
      <h1 className="text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
        Inivia
      </h1>
      <p className="text-base text-secondary sm:text-lg">
        React + Vite + Tailwind, mobile-first.
      </p>
      <button
        type="button"
        className="w-full rounded-xl bg-accent px-6 py-3 font-semibold text-foreground sm:w-auto"
      >
        Empezar
      </button>
    </main>
  )
}

export default App
