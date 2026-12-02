import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DevelopmentsSection from "@/components/DevelopmentsSection";

export default function DevelopmentsPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col justify-between">
      <Navbar />
      <main className="flex-1">
        <DevelopmentsSection />
      </main>
      <Footer />
    </div>
  );
}
