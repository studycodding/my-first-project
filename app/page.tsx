
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <nav className="flex justify-between items-center px-8 py-6">
        <h2 className="text-2xl font-bold text-pink-400">
          My Website
        </h2>
        <div className="flex gap-5 text-sm">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="text-center py-24 px-6">
        <h1 className="text-5xl font-bold text-pink-400">
          Welcome to My Website
        </h1>
        <p className="mt-6 text-lg text-slate-300">
          We are happy to have you here!
        </p>
        <a
          href="#about"
          className="inline-block mt-8 rounded-full bg-pink-500 px-8 py-3 font-bold"
        >
          Explore More
        </a>
      </section>

      <section id="about" className="px-8 py-16 text-center">
        <h2 className="text-3xl font-bold text-pink-400">
          About Us
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-slate-300">
          Welcome to our website. We are here to share
          useful information and provide the best services.
        </p>
      </section>

      <section id="services" className="bg-slate-900 px-8 py-16 text-center">
        <h2 className="text-3xl font-bold text-pink-400">
          Our Services
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-slate-800 p-8">
            <h3 className="text-xl font-bold">Web Design</h3>
            <p className="mt-3 text-slate-300">
              Beautiful website designs.
            </p>
          </div>
          <div className="rounded-xl bg-slate-800 p-8">
            <h3 className="text-xl font-bold">Development</h3>
            <p className="mt-3 text-slate-300">
              Modern website development.
            </p>
          </div>
          <div className="rounded-xl bg-slate-800 p-8">
            <h3 className="text-xl font-bold">Support</h3>
            <p className="mt-3 text-slate-300">
              Helpful customer support.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="px-8 py-16 text-center">
        <h2 className="text-3xl font-bold text-pink-400">
          Contact Us
        </h2>
        <p className="mt-4 text-slate-300">
          Thank you for visiting our website!
        </p>
        <p className="mt-5">Email: example@gmail.com</p>
      </section>

      <footer className="border-t border-slate-800 py-6 text-center text-slate-400">
        © 2026 My Website. All Rights Reserved.
      </footer>

    </main>
  );
}

