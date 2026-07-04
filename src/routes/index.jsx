import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AOS from "aos";
import { FaTooth } from "react-icons/fa";
import { Navbar, ScrollProgress, ScrollTop, WhatsappFab } from "@/components/site/Navbar";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Team } from "@/components/site/Team";
import { Treatments, WhyChooseUs, Process } from "@/components/site/Sections";
import { BeforeAfter, Testimonials, Gallery, FAQ } from "@/components/site/Media";
import { Contact, AppointmentSection, Footer } from "@/components/site/Contact";
import { TrustBadges } from "@/components/site/TrustBadges";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Budha Dental Hospital — Healthy Smiles Begin Here"
    }, {
      name: "description",
      content: "Premium dental care with modern technology and gentle treatment. Book your visit at Budha Dental Hospital — implants, aligners, whitening & more."
    }]
  }),
  component: Home
});
function Home() {
  const bookRef = useRef(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 60
    });
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);
  const scrollToBook = () => bookRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
  return <>
      <AnimatePresence>
        {loading && <motion.div exit={{
        opacity: 0
      }} transition={{
        duration: 0.4
      }} className="fixed inset-0 z-[100] grid place-items-center bg-background">
            <motion.div animate={{
          scale: [1, 1.15, 1]
        }} transition={{
          duration: 1.6,
          repeat: Infinity
        }} className="grid h-24 w-24 place-items-center rounded-3xl bg-white border border-border shadow-soft p-3">
              <img src="/logo (2).png" alt="Loading Logo" className="h-16 w-16 object-contain" />
            </motion.div>
          </motion.div>}
      </AnimatePresence>

      <AnnouncementBar />
      <ScrollProgress />
      <Navbar onBook={scrollToBook} />
      <main>
        <Hero onBook={scrollToBook} />
        <TrustBadges />
        <About />
        <Team />
        <Treatments />
        <WhyChooseUs />
        <Process />
        <BeforeAfter />
        <Testimonials />
        <Gallery />
        <FAQ />
        <Contact />
        <AppointmentSection formRef={bookRef} />
      </main>
      <Footer />
      <ScrollTop />
      <WhatsappFab />
    </>;
}
