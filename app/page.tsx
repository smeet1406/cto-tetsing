import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import BackgroundAurora from '@/components/BackgroundAurora';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <BackgroundAurora />
      <Navigation />
      <HeroSection />
      
      <section id="portfolio" className="relative min-h-screen flex items-center justify-center px-4 py-24">
        <div className="mx-auto max-w-6xl w-full">
          <div className="rounded-3xl border border-white/20 bg-white/5 p-8 md:p-12 backdrop-blur-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Portfolio
            </h2>
            <p className="text-xl text-zinc-300 leading-relaxed">
              Discover our latest projects and creative works. Coming soon.
            </p>
          </div>
        </div>
      </section>

      <section id="case-study" className="relative min-h-screen flex items-center justify-center px-4 py-24">
        <div className="mx-auto max-w-6xl w-full">
          <div className="rounded-3xl border border-white/20 bg-white/5 p-8 md:p-12 backdrop-blur-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Case Study
            </h2>
            <p className="text-xl text-zinc-300 leading-relaxed">
              Deep dive into our success stories and client transformations. Coming soon.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="relative min-h-screen flex items-center justify-center px-4 py-24">
        <div className="mx-auto max-w-6xl w-full">
          <div className="rounded-3xl border border-white/20 bg-white/5 p-8 md:p-12 backdrop-blur-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Contact
            </h2>
            <p className="text-xl text-zinc-300 leading-relaxed mb-8">
              Get in touch with us to start your next project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-purple-500/50 transition-all hover:scale-105 hover:shadow-purple-500/70">
                Send Message
              </button>
              <button className="rounded-full border-2 border-white/30 bg-white/5 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all hover:scale-105 hover:border-white/50 hover:bg-white/10">
                Schedule Call
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
