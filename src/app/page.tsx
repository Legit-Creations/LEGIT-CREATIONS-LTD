import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/service";
import Project from "@/components/project";
import Industries from "@/components/industries";

import Footer from "@/components/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-white text-[#171717]">
      <Header />
      <Hero />
      <Services />
      <Project />
      <Industries />
      <Footer />
    </main>
  );
}
