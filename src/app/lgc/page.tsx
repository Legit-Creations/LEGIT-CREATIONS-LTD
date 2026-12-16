import type { Metadata } from "next";
import Header from "@/components/Header";
import FooterPage from "@/components/FooterPage";

export const metadata: Metadata = {
  title: "LGC | Legit Creations Ltd.",
  description:
    "Learn about Legit Creations Ltd., explore our approach to technology, and start a project conversation with our team.",
};

export default function LGCPage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#FDFBF7]">
      <Header />
      <FooterPage />
    </main>
  );
}
