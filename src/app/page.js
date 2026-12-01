export default function ComingSoonPage() {
  return (
    <main className="bg-lentera-hero flex min-h-screen flex-col items-center justify-center px-6 text-center text-white">
      <img
        src="/logos/lentera-wordmark-white.svg"
        alt="Lentera"
        className="h-14 w-auto sm:h-16"
      />
      <span className="mt-6 inline-block rounded-full border border-white/40 bg-white/15 px-4 py-1 text-xs font-bold tracking-wide uppercase backdrop-blur-xs">
        Segera Hadir
      </span>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-orange-50 sm:text-base">
        Platform petisi dan urun dana untuk menyalakan inovasi Indonesia.
      </p>
      <p className="mt-10 text-xs text-white/75">&copy; 2026 Lentera</p>
    </main>
  );
}
