


import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white p-10 rounded-3xl shadow-lg text-center max-w-md">
        <h1 className="text-3xl font-bold text-blue-600">
          Dashboard App
        </h1>

        <p className="text-gray-500 mt-3">
          Microsoft-style Admin Dashboard
        </p>

        <div className="mt-8 space-y-4">
          <Link
            href="/signin"
            className="block bg-blue-600 text-white py-3 rounded-xl"
          >
            Sign In
          </Link>

          <Link
            href="/signup"
            className="block border border-blue-600 text-blue-600 py-3 rounded-xl"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
