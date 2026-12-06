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

      {/* 6. WHAT IT COSTS (LET'S TALK NUMBERS) */}
      <section id="costs" className="py-24 md:py-36 px-6 sm:px-8 bg-[#F7F7F5] text-[#1C2023] rounded-none">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] text-[#1C2023] mb-4 rounded-none">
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

          {/* Reassurance text & CTA */}
          <div className="mt-16 md:mt-20 max-w-2xl mx-auto text-center border-t border-[#1C2023]/15 pt-12">
            <p className="text-base sm:text-lg text-[#1C2023]/80 leading-relaxed mb-8 font-normal">
              These are starting prices, not final quotes. Your actual cost depends on the size of your space, materials and scope of work. We'll discuss everything during your free in-home consultation.
            </p>

            <a
              href="#form"
              className="inline-block bg-[#243D36] hover:bg-[#1a2c27] text-white font-bold text-lg px-8 py-4 rounded-none shadow-none transition-colors duration-200"
            >
              Get a quote.
            </a>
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
