import { AdminDashboard } from "./admin-dashboard";

export const metadata = {
  title: "Admin Dashboard",
};

export default function AdminPage() {
  return (
    <main className="min-h-[80vh]">
      <AdminDashboard />
    </main>
  );
}
