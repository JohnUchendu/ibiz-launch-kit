import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function EmailPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="container mx-auto py-16">
        <h1 className="text-3xl font-bold mb-8">Email Integration (Mock)</h1>
        <div className="bg-white p-6 rounded shadow">
          <p>Inbox preview, send emails, and analytics charts will appear here (mock only).</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
