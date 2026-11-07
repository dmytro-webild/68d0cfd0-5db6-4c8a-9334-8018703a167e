import { useState } from 'react';

export default function HomePage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    area: '',
    projectType: 'Basement',
  });

  const scrollToForm = () => {
    const formEl = document.getElementById('form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const costItems = [
    { label: 'Basements', price: '$35,000 – $140,000+' },
    { label: 'Kitchens', price: '$10,000 – $140,000+' },
    { label: 'Bathrooms', price: '$12,000 – $65,000+' },
    { label: 'Whole house', price: '$90 – $250+ / sq. ft.' },
  ];

  const faqItems = [
    {
      q: 'Do you handle permits?',
      a: 'Yes. We apply and book the inspections.',
    },
    {
      q: 'What if you find something behind the walls?',
      a: 'We write it up with a price. Nothing happens until you sign it.',
    },
    {
      q: 'Do we have to move out?',
      a: 'Almost never. We plan the work around your family.',
    },
    {
      q: 'Why only one project at a time?',
      a: "So your job never waits on someone else's. It also means our calendar fills up, so reach out early.",
    },
  ];

  return (
    <div className="w-full bg-white text-[#111111] selection:bg-[#1F4D3A] selection:text-white">

      {/* 1. HERO SECTION */}
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-[680px] mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-[#111111]">
            Your house isn't too small. It's unfinished.
          </h1>
          
          <p className="text-lg sm:text-[20px] text-[#111111] mt-6 leading-relaxed font-normal">
            Family-run renovations in Cochrane and Calgary. We take one project at a time, so yours is the only one.
          </p>
        </div>

        {/* Full-width 16:9 video slot for VSL */}
        <div className="max-w-4xl mx-auto mt-12 mb-10">
          <div 
            onClick={() => setIsPlaying(!isPlaying)}
            className="aspect-video w-full bg-neutral-900 rounded-lg overflow-hidden relative cursor-pointer flex items-center justify-center text-white"
          >
            {isPlaying ? (
              <div className="w-full h-full bg-neutral-950 flex flex-col items-center justify-center p-6 text-center relative">
                <video
                  className="w-full h-full object-cover"
                  controls
                  autoPlay
                  src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                >
                  Your browser does not support the video tag.
                </video>
                <div className="absolute bottom-4 left-4 bg-black/80 text-white text-xs px-3 py-1.5 rounded">
                  Captions on
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center mb-4 transition-all">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-current ml-1" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Watch this first.
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="max-w-[680px] mx-auto text-center">
          <button
            onClick={scrollToForm}
            className="bg-[#1F4D3A] hover:bg-[#16382a] text-white font-bold text-lg sm:text-xl px-8 py-4 rounded-md transition-all cursor-pointer inline-block"
          >
            Book a free visit
          </button>
          
          <p className="text-base text-neutral-600 mt-4 font-normal">
            Free 30-minute visit. You keep the layout sketch, whoever you hire.
          </p>
        </div>
      </section>

      {/* 2. THE PROBLEM */}
      <section className="py-24 md:py-36 px-6">
        <div className="max-w-[680px] mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] text-[#111111]">
            Most renovations go wrong for the same three reasons.
          </h2>

          <div className="my-12 space-y-6 text-lg sm:text-[20px] text-[#111111] font-normal leading-relaxed">
            <p>Vague quotes that grow halfway through.</p>
            <p>Timelines nobody meant to keep.</p>
            <p>Crews split across five jobs at once.</p>
          </div>

          <p className="text-lg sm:text-[20px] font-bold text-[#111111]">
            We built our company to fix all three.
          </p>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="py-24 md:py-36 px-6">
        <div className="max-w-[680px] mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] text-[#111111]">
            Your price is fixed before we build anything.
          </h2>

          <div className="my-12 space-y-8 text-left max-w-[620px] mx-auto">
            <p className="text-lg sm:text-[20px] text-[#111111] leading-relaxed">
              <span className="font-black text-[#1F4D3A] text-xl sm:text-2xl mr-2">1.</span>
              We visit, measure, and listen. Free.
            </p>
            <p className="text-lg sm:text-[20px] text-[#111111] leading-relaxed">
              <span className="font-black text-[#1F4D3A] text-xl sm:text-2xl mr-2">2.</span>
              You get a written scope with every line itemized.
            </p>
            <p className="text-lg sm:text-[20px] text-[#111111] leading-relaxed">
              <span className="font-black text-[#1F4D3A] text-xl sm:text-2xl mr-2">3.</span>
              You get one price. It only changes if you sign a change first.
            </p>
          </div>

          <button
            onClick={scrollToForm}
            className="bg-[#1F4D3A] hover:bg-[#16382a] text-white font-bold text-lg sm:text-xl px-8 py-4 rounded-md transition-all cursor-pointer inline-block"
          >
            Book a free visit
          </button>
        </div>
      </section>

      {/* 4. ONE PROJECT AT A TIME */}
      <section className="py-24 md:py-36 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Clean Image Slot */}
          <div className="w-full aspect-[4/3] bg-neutral-100 rounded-lg" />

          <div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-[1.15] text-[#111111]">
              We take one project at a time.
            </h2>
            <p className="text-lg sm:text-[20px] text-[#111111] leading-relaxed my-6 font-normal">
              I'm Peter Nehaj. I've been a carpenter for over 20 years, and this has always been a family business. We take one job at a time, so you never wait on someone else's. The person who quotes your job builds it.
            </p>
            <p className="text-lg sm:text-[20px] font-bold text-[#111111]">
              — Peter Nehaj
            </p>
          </div>
        </div>
      </section>

      {/* 5. OUR WORK */}
      <section className="py-24 md:py-36 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] text-[#111111] text-center">
            Real work. Real homes.
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mt-12">
            {[1, 2, 3, 4, 5, 6].map((index) => (
              <div 
                key={index} 
                className="w-full aspect-[4/3] bg-neutral-100 rounded-lg"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHAT IT COSTS */}
      <section className="py-24 md:py-36 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] text-[#111111] text-center mb-12 md:mb-16">
            What it costs.
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 text-center">
            {costItems.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="text-sm sm:text-base text-neutral-500 font-normal mb-1 sm:mb-2">
                  {item.label}
                </span>
                <span className="text-xl sm:text-2xl md:text-3xl font-bold text-[#111111] tracking-tight">
                  {item.price}
                </span>
              </div>
            ))}
          </div>

          <p className="text-base sm:text-lg text-neutral-500 text-center mt-12 md:mt-16 mb-8 font-normal">
            Every home is different. You'll get an exact, fixed price after the free visit.
          </p>

          <div className="text-center">
            <button
              onClick={scrollToForm}
              className="bg-[#1F4D3A] hover:bg-[#16382a] text-white font-bold text-lg sm:text-xl px-8 py-4 rounded-md transition-all cursor-pointer inline-block"
            >
              Book a free visit
            </button>
          </div>
        </div>
      </section>

      {/* 7. QUESTIONS */}
      <section className="py-24 md:py-36 px-6">
        <div className="max-w-[680px] mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] text-[#111111] text-center mb-12">
            Questions.
          </h2>

          <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {faqItems.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="py-5">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between text-left focus:outline-none cursor-pointer"
                  >
                    <span className="text-lg sm:text-[20px] font-bold text-[#111111] pr-4">
                      {item.q}
                    </span>
                    <span className="text-xl font-bold text-[#111111] select-none">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="text-base sm:text-lg text-[#111111] mt-3 leading-relaxed font-normal">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FINAL CALL TO ACTION + FORM */}
      <section id="form" className="py-24 md:py-36 px-6">
        <div className="max-w-[540px] mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] text-[#111111]">
            Book your free visit.
          </h2>

          <p className="text-base sm:text-lg text-neutral-600 mt-4 mb-10 font-normal">
            30 minutes. No pitch. You keep the sketch.
          </p>

          {submitted ? (
            <div className="py-8 px-6 text-center">
              <p className="text-xl font-bold text-[#1F4D3A] mb-2">
                Got it. Peter will get back to you within 3 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-bold text-[#111111] mb-2">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-neutral-100 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1F4D3A] text-[#111111]"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#111111] mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-neutral-100 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1F4D3A] text-[#111111]"
                  placeholder="Phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#111111] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-neutral-100 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1F4D3A] text-[#111111]"
                  placeholder="Email address"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#111111] mb-2">
                  Area (Cochrane / Calgary)
                </label>
                <input
                  type="text"
                  required
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  className="w-full px-4 py-3 bg-neutral-100 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1F4D3A] text-[#111111]"
                  placeholder="Which area?"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#111111] mb-2">
                  Project type
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full px-4 py-3 bg-neutral-100 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1F4D3A] text-[#111111]"
                >
                  <option value="Basement">Basement</option>
                  <option value="Kitchen">Kitchen</option>
                  <option value="Bathroom">Bathroom</option>
                  <option value="Garage">Garage</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1F4D3A] hover:bg-[#16382a] text-white font-bold text-lg px-8 py-4 rounded-md transition-all cursor-pointer mt-4"
              >
                Book a free visit
              </button>
            </form>
          )}

          <p className="text-sm sm:text-base text-neutral-600 mt-8 font-normal">
            Or call or text Peter: (647) 675-5509 · peter.nehaj@gmail.com
          </p>
        </div>
      </section>

    </div>
  );
}
