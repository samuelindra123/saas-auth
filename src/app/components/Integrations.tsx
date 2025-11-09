export default function Integrations() {
  const logos = [
    "react", "nextjs", "vercel", "nodejs", "python", "go"
  ]
  return (
    <section className="py-16 md:py-20 text-center">
      <h4 className="text-slate-400 text-sm font-bold tracking-wider uppercase mb-8">
        Integrates with your stack
      </h4>
      <div className="flex flex-wrap justify-center gap-12 grayscale opacity-70">
        {logos.map((name) => (
          <img
            key={name}
            src={`https://raw.githubusercontent.com/gilbarbara/logos/main/logos/${name}.svg`}
            alt={`${name} logo`}
            className="h-10"
          />
        ))}
      </div>
    </section>
  )
}
