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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const costItems = [
    {
      title: 'Basement Finishing',
      price: 'Starting at $35,000',
      description: 'Turn an unfinished basement into a space you actually use.',
      image: 'https://img.b2bpic.net/free-photo/life-style_1122-1801.jpg',
    },
    {
      title: 'Kitchen Renovations',
      price: 'Starting at $10,000',
      description: 'From updating your existing kitchen to completely reworking its layout.',
      image: 'https://img.b2bpic.net/free-photo/kitchen-work_1098-13989.jpg',
    },
    {
      title: 'Bathroom Renovations',
      price: 'Starting at $12,000',
      description: 'From replacing outdated fixtures and finishes to a complete bathroom remodel.',
      image: 'https://img.b2bpic.net/free-photo/modern-interior-with-black-white-stripes_181624-168.jpg',
    },
    {
      title: 'Whole-Home Renovations',
      price: 'Starting at $90 per sq. ft.',
      description: 'Rework multiple rooms, layouts and finishes throughout your home.',
      image: 'https://img.b2bpic.net/free-photo/3d-rendering-dining-room-kitchen-with-luxury-decor_105762-2054.jpg',
    },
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
        <div className="max-w-4xl mx-auto mt-12">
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

        {/* Google Review Card below VSL */}
        <div className="max-w-3xl mx-auto mt-10 p-6 sm:p-8 bg-[#F9F9F8] border border-neutral-200/80 rounded-2xl shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-neutral-200/70">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center shadow-2xs shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-[#111111] text-base">Google Review</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-[#1F4D3A]/10 text-[#1F4D3A]">
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Verified
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="flex items-center text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-neutral-600">5.0 / 5.0 Rating</span>
                </div>
              </div>
            </div>
            <div className="text-xs text-neutral-500 font-medium">
              Posted on Google Reviews
            </div>
          </div>

          <p className="mt-5 text-base sm:text-lg text-[#111111] leading-relaxed italic font-normal">
            "Peter and his crew did an unbelievable job on our basement renovation in Cochrane. Fixed-price quote with zero surprises, kept to the exact timeline, and paid unbelievable attention to every detail. Hands down the best contracting experience we've ever had."
          </p>

          <div className="mt-5 flex items-center justify-between pt-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1F4D3A] text-white font-bold text-sm flex items-center justify-center shrink-0">
                MS
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#111111]">Mark & Sarah Jenkins</h3>
                <p className="text-xs text-neutral-500">Homeowners • Cochrane, AB</p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#1F4D3A] font-semibold">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              5.0 Star Homeowner Review
            </div>
          </div>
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

          <div className="mt-12 space-y-8 text-left max-w-[620px] mx-auto">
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
      <section id="costs" className="py-24 md:py-36 px-6 sm:px-8 bg-[#F7F7F5] text-[#1C2023] rounded-none">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] text-[#1C2023] mb-4">
              Let's talk numbers.
            </h2>
            <p className="text-lg sm:text-xl text-[#1C2023]/80 font-normal leading-relaxed">
              No two homes are the same, but here's what you can expect to budget for your renovation.
            </p>
          </div>

          {/* 2x2 Architectural Grid (Desktop) / 1 Column (Mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {costItems.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-[#1C2023]/15 rounded-none shadow-none flex flex-col overflow-hidden"
              >
                {/* Large Architectural Image Slot */}
                <div className="w-full aspect-[16/10] bg-neutral-100 overflow-hidden border-b border-[#1C2023]/15 rounded-none">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover rounded-none"
                  />
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between bg-white rounded-none">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1C2023] mb-2 rounded-none">
                      {item.title}
                    </h3>
                    <div className="text-xl sm:text-2xl font-bold text-[#243D36] tracking-tight mb-4 rounded-none">
                      {item.price}
                    </div>
                    <p className="text-base text-[#1C2023]/80 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Reassurance text */}
          <div className="mt-16 md:mt-20 max-w-2xl mx-auto text-center border-t border-[#1C2023]/15 pt-12">
            <p className="text-base sm:text-lg text-[#1C2023]/80 leading-relaxed font-normal">
              These are starting prices, not final quotes. Your actual cost depends on the size of your space, materials and scope of work. We'll discuss everything during your free in-home consultation.
            </p>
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
            Or call or text Peter: (647) 675-5509 · info@nehajrenovations.com
          </p>
        </div>
      </section>

    </div>
  );
}
