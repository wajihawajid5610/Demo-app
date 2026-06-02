export default function RecordsPage() {
  const data = [
    {
      id: 1,
      title: "Employee Data",
      category: "HR",
    },
    {
      id: 2,
      title: "Sales Report",
      category: "Sales",
    },
  ];

  return (
    <div className="bg-white rounded-3xl p-8">
      <h1 className="text-2xl font-bold mb-6">
        Records
      </h1>

      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-4">
              Title
            </th>
            <th className="text-left">
              Category
            </th>
            <th className="text-left">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr
              key={item.id}
              className="border-b"
            >
              <td className="py-4">
                {item.title}
              </td>

              <td>
                {item.category}
              </td>

              <td className="space-x-2">
                <button
                  className="
                  bg-blue-100
                  text-blue-600
                  px-3 py-2
                  rounded-lg
                  "
                >
                  Edit
                </button>

                <button
                  className="
                  bg-red-100
                  text-red-600
                  px-3 py-2
                  rounded-lg
                  "
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}