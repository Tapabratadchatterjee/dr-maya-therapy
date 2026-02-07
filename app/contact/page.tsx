export default function ContactPage() {
  return (
    <main className="min-h-screen bg-cream">
      {/* Spacer for the Fixed Navbar */}
      <div className="h-40"></div>

      <section className="py-24 px-[3.75vw] max-w-3xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-olive-dark mb-6 preFade delay-100">Contact</h1>
          <p className="text-[1.2rem] text-olive-dark preFade delay-200">
            Please fill out the form below and I will get back to you shortly.
          </p>
        </div>

        {/* The "Lilac" Form Design */}
        <form className="space-y-12 preFade delay-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold mb-3 opacity-50">First Name</label>
              <input type="text" className="input-lilac" placeholder="Jane" />
            </div>
            <div className="flex flex-col">
              <label className="text-[10px] uppercase tracking-[0.2em] font-bold mb-3 opacity-50">Last Name</label>
              <input type="text" className="input-lilac" placeholder="Doe" />
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-[10px] uppercase tracking-[0.2em] font-bold mb-3 opacity-50">Email Address</label>
            <input type="email" className="input-lilac" placeholder="email@example.com" required />
          </div>

          <div className="flex flex-col">
            <label className="text-[10px] uppercase tracking-[0.2em] font-bold mb-3 opacity-50">Message</label>
            <textarea rows={8} className="input-lilac resize-none" placeholder="How can I help?"></textarea>
          </div>

          <div className="pt-6">
            <button type="submit" className="btn-lilac bg-olive-dark text-cream border-olive-dark w-full md:w-auto">
              Send Message
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}