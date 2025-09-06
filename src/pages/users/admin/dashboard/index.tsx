import DashboardHeader from "@/components/dashboard-header";
import Loading from "@/components/loading";

export default function AdminDashboard() {
  const isLoading = false;

  if (isLoading) {
    return <Loading variant="bars" fullScreen />;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <DashboardHeader />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6"></div>
      </div>
    </div>
  );
}
