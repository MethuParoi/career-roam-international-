
import Navbar from "@/components/ui/Navigation/Navbar";
import "../global.css";
import Footer from "@/components/ui/Navigation/Footer";
import StickyContactBanner from "@/components/ui/StickyContactBanner";


export default function RootLayout({
  children,
}) {
  return (
    <div>
      <div className="min-w-screen min-h-screen flex flex-col">
        <Navbar />
        <div className="mt-5 md:mt-10 flex-1 min-h-[80dvh]">
          {children}
        </div>
        <Footer />
        <StickyContactBanner />
      </div>
    </div>
  );
}