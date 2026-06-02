import StatsCard from "@/components/cards/StatsCard";

export default function DashboardPage() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-8">
        Dashboard Overview
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <StatsCard
          title="Total Records"
          value="150"
        />

        <StatsCard
          title="Active Records"
          value="90"
        />

        <StatsCard
          title="Pending Records"
          value="60"
        />
      </div>
    </>
  );
}