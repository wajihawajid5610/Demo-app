export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 rounded-xl bg-blue-600"></div>

      <div>
        <h2 className="font-bold text-lg">Dashboard</h2>
        <p className="text-xs text-gray-500">
          Management System
        </p>
      </div>
    </div>
  );
}