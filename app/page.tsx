import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-white to-cyan-50 px-6 py-12">

      <div className="text-center max-w-2xl bg-white border border-teal-100 shadow-xl shadow-teal-900/5 rounded-2xl px-8 py-12 sm:px-14">

        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-teal-600 flex items-center justify-center shadow-lg shadow-teal-600/20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 6v12M6 12h12" />
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
            </svg>
          </div>
        </div>

        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-600 mb-3">
          Welcome to MediCare
        </p>

        <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-5 leading-tight">
          MediCare Hospital
        </h1>

        <p className="text-slate-500 text-base sm:text-lg leading-relaxed mb-9">
          Your Health, Our Priority. Manage appointments and
          access healthcare services easily with our Hospital
          Management System.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <Link
            href="/login"
            className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 active:bg-teal-800 transition-all duration-300 shadow-md shadow-teal-600/20"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="bg-white text-teal-700 border border-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-all duration-300"
          >
            Register
          </Link>

        </div>

        <div className="mt-10 pt-6 border-t border-slate-100">
          <p className="text-xs text-slate-400">
            Providing better healthcare through technology.
          </p>
        </div>

      </div>

    </main>
  );
}