import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { freeTools } from "@/data/tools";
// import { ToolCard } from "@/components/ToolCard";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <section className="py-16 bg-gray-50">
        {/* <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {freeTools.map((tool, idx) => (
            <ToolCard key={idx} name={tool.name} icon={tool.icon} />
          ))}
        </div> */}
      </section>
      <Footer />
    </div>
  );
}
