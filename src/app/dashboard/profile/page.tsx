export default function ProfilePage() {
  return (
    <div className="bg-white p-8 rounded-3xl">
      <div className="flex items-center gap-5">
        <div className="w-24 h-24 rounded-full bg-blue-600"></div>

        <div>
          <h2 className="text-2xl font-bold">
            John Doe
          </h2>

          <p className="text-gray-500">
            john@example.com
          </p>
        </div>
      </div>
    </div>
  );
}