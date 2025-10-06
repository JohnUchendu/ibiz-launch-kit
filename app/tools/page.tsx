import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { freeTools } from "@/data/tools";
import { ToolCard } from "@/components/ToolCard";

export default function ToolsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="container mx-auto py-16">
        <h1 className="text-3xl font-bold mb-8">Free Tools Dashboard (Mock)</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {freeTools.map((tool, idx) => (
            <ToolCard key={idx} name={tool.name} icon={tool.icon} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
