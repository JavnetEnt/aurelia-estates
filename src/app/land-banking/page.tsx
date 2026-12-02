import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LandBankingAndFloorplans from "@/components/LandBankingAndFloorplans";

export default function LandBankingPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col justify-between">
      <Navbar />
      <main className="flex-1">
        <LandBankingAndFloorplans />
      </main>
      <Footer />
    </div>
  );
}
