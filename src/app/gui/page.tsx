import type { Metadata } from "next";
import GuiShell from "@/components/gui/GuiShell";
import { About, Contact, Credentials, Education, Experience, Footer, Hero, Projects, Skills } from "@/components/gui/Sections";

export const metadata: Metadata = {
  title: "Portfolio",
  alternates: { canonical: "/gui" },
};

export default function GuiPage() {
  return (
    <GuiShell>
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </GuiShell>
  );
}
