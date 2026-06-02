import Link from "next/link";

export default function SignUp() {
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
          Create Account
        </h1>

        <div className="space-y-5">
          <input
            placeholder="Full Name"
            className="w-full border rounded-xl p-3"
          />

          <input
            placeholder="Email"
            className="w-full border rounded-xl p-3"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded-xl p-3"
          />

          <input
            type="password"
            placeholder="Confirm Password"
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
            Create Account
          </button>
        </div>

        <p className="mt-6 text-center">
          Already have an account?{" "}
          <Link
            href="/signin"
            className="text-blue-600"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}