export default function About() {
  return (
    <div className="container-px mx-auto py-14">
      <section className="prose dark:prose-invert max-w-none">
        <h1>About Us</h1>
        <p>We are a small team passionate about building beautiful web experiences that are fast, accessible, and maintainable.</p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
        <p className="text-slate-700 dark:text-slate-300">Empower teams to ship high-quality products with a solid foundation and modern tooling.</p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-6">Our Team</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="rounded-xl border border-slate-200 dark:border-slate-800 p-6">
              <div className="h-16 w-16 rounded-full bg-slate-300 dark:bg-slate-700 mb-3"></div>
              <div className="font-semibold">Team Member {i}</div>
              <div className="text-sm text-slate-500">Role {i}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

