import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DashboardCard } from "@/components/Dashboard";

export default function AdminDashboard() {
  const cards = [
    { title: "Websites Created", value: "12" },
    { title: "Emails Sent", value: "34" },
    { title: "QR Codes Generated", value: "27" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="container mx-auto py-16">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard (Mock)</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((c, idx) => (
            <DashboardCard key={idx} title={c.title} value={c.value} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
