import Link from "next/link";

export default function SignIn() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div
        className="
        bg-white
        p-10
        rounded-3xl
        shadow-lg
        w-full
        max-w-md
        "
      >
        <h1 className="text-3xl font-bold mb-8">
          Welcome Back
        </h1>

        <div className="space-y-5">
          <input
            placeholder="Email"
            className="w-full border rounded-xl p-3"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded-xl p-3"
          />

          <button
            className="
            w-full
            bg-blue-600
            text-white
            py-3
            rounded-xl
            "
          >
            Sign In
          </button>
        </div>

        <p className="mt-6 text-center">
          Don't have an account?{" "}
          <Link
            href="/signup"
            className="text-blue-600"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}