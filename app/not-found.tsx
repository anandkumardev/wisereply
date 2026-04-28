import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-5 relative overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg,#000 0px,#000 1px,transparent 1px,transparent 60px),repeating-linear-gradient(90deg,#000 0px,#000 1px,transparent 1px,transparent 60px)",
        }}
      />

      {/* Soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gray-100 blur-3xl opacity-50 pointer-events-none" />

      <div className="relative z-10 text-center max-w-md">
        {/* Big 404 */}
        <p className="text-[120px] sm:text-[160px] font-bold text-gray-100 leading-none tracking-tighter select-none">
          404
        </p>

        <h1 className="text-2xl font-semibold text-gray-900 mb-3">
          Page not found
        </h1>
        <p className="text-sm text-gray-500 leading-relaxed mb-8">
          The page you're looking for doesn't exist or was moved.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 bg-neutral-900 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-neutral-700 active:scale-[0.98] transition-all duration-150 w-full sm:w-auto"
          >
            Go home
          </Link>
          <Link
            href="/dashboard"
            className="flex items-center justify-center gap-2 border border-gray-200 text-gray-700 text-sm font-medium px-5 py-2.5 rounded-lg hover:border-gray-300 hover:text-gray-900 transition-all duration-150 w-full sm:w-auto"
          >
            Go to dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
