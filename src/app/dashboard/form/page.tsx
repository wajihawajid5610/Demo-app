export default function FormPage() {
  return (
    <div className="bg-white p-8 rounded-3xl">
      <h1 className="text-2xl font-bold mb-6">
        Add New Record
      </h1>

      <div className="space-y-5">
        <input
          placeholder="Title"
          className="w-full border rounded-xl p-3"
        />

        <input
          placeholder="Category"
          className="w-full border rounded-xl p-3"
        />

        <textarea
          //rows="5"
          placeholder="Description"
          className="w-full border rounded-xl p-3"
        />

        <button
          className="
          bg-blue-600
          text-white
          px-6
          py-3
          rounded-xl
          "
        >
          Save Record
        </button>
      </div>
    </div>
  );
}