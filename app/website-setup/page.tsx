import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { websiteTemplates } from "@/data/templates";

export default function WebsiteSetupPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="container mx-auto py-16">
        <h1 className="text-3xl font-bold mb-8">Website Templates</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {websiteTemplates.map((t, idx) => (
            <div key={idx} className="bg-white p-4 rounded-lg shadow">
              <img src={t.preview} alt={t.name} className="mb-4 rounded"/>
              <h3 className="font-semibold">{t.name}</h3>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
