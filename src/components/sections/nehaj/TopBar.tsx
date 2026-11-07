export default function TopBar() {
  return (
    <div className="bg-[#1C2023] text-[#F7F7F5] py-2 px-4 text-center font-sans text-xs sm:text-sm z-[1001] relative border-b border-[#243D36]/40">
      <div className="w-content-width mx-auto flex items-center justify-center gap-2 flex-wrap text-center font-medium">
        <span>Serving Calgary &amp; Cochrane</span>
        <span className="opacity-40">|</span>
        <span>
          Speak directly with Peter:{" "}
          <a
            href="tel:6476755509"
            className="underline font-semibold hover:text-[#D6D5D0] transition-colors ml-0.5"
          >
            (647) 675-5509
          </a>
        </span>
      </div>
    </div>
  );
}
