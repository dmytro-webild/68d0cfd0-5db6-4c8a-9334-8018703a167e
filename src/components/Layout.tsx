import { Outlet } from 'react-router-dom';

export default function Layout() {
  const scrollToForm = () => {
    const formEl = document.getElementById('form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white text-[#111111] min-h-screen font-sans flex flex-col">
      {/* HEADER */}
      <header className="w-full bg-white sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <a href="#" className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#111111]">
            Nehaj Renovations
          </a>
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="tel:6476755509"
              className="text-sm sm:text-base font-semibold text-[#111111] hover:underline"
            >
              (647) 675-5509
            </a>
            <button
              onClick={scrollToForm}
              className="bg-[#1F4D3A] hover:bg-[#16382a] text-white font-bold text-sm sm:text-base px-5 py-2.5 rounded-md transition-all cursor-pointer"
            >
              Book a free visit
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-grow pb-24 md:pb-16">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="w-full py-12 text-center text-sm text-neutral-500">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-semibold text-[#111111]">Nehaj Renovations</p>
          <p>Cochrane and Calgary</p>
          <a href="tel:6476755509" className="hover:underline font-medium text-[#111111]">
            (647) 675-5509
          </a>
        </div>
      </footer>

      {/* STICKY BOTTOM BAR ON MOBILE */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-3 z-50 flex items-center justify-between gap-3 md:hidden">
        <a
          href="tel:6476755509"
          className="flex-1 text-center py-3 px-4 font-bold text-[#111111] bg-neutral-100 rounded-md text-sm"
        >
          Call / Text
        </a>
        <button
          onClick={scrollToForm}
          className="flex-1 text-center py-3 px-4 font-bold text-white bg-[#1F4D3A] rounded-md text-sm cursor-pointer"
        >
          Book a free visit
        </button>
      </div>
    </div>
  );
}
