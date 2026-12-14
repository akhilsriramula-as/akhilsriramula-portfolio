import { createFileRoute } from "@tanstack/react-router";

import { BackToTop, Contact, Footer } from "@/components/portfolio/Contact";
import { Hero } from "@/components/portfolio/Hero";
import { Navbar } from "@/components/portfolio/Navbar";
import { Projects } from "@/components/portfolio/Projects";
import { PROFILE } from "@/lib/site-data";
import { About, Education, Experience, Services, Skills } from "@/components/portfolio/Sections";

const TITLE = "Sriramula Akhil | Data Analyst, Power BI, Tableau & SQL Portfolio";
const DESCRIPTION =
  "Data Analyst portfolio of Sriramula Akhil: Power BI and Tableau dashboards, SQL analysis, data modeling and analytics projects.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(PROFILE.photoUrl?.startsWith("https://")
        ? [
            { property: "og:image", content: PROFILE.photoUrl },
            { name: "twitter:image", content: PROFILE.photoUrl },
          ]
        : []),
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
