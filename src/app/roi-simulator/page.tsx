import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RoiAndInspectionSection from "@/components/RoiAndInspectionSection";

export default function RoiSimulatorPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col justify-between">
      <Navbar />
      <main className="flex-1">
        <RoiAndInspectionSection />
      </main>
      <Footer />
    </div>
  );
}
