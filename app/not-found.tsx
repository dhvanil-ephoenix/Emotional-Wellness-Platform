import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/404-bg.jpg)" }}
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 text-center px-4">
        <h1 className="text-8xl md:text-9xl font-bold text-white mb-4">404</h1>
        <p className="text-lg text-white/70 mb-10 max-w-[30rem]">
          Page not found. The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block bg-black/40 backdrop-blur-sm text-white border border-white/30 px-8 py-3 text-sm font-semibold uppercase tracking-widest hover:bg-white hover:text-black transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
