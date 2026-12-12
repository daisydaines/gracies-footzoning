import Nav from "@/components/nav";
import Hero from "@/components/hero";
import Ticker from "@/components/ticker";
import WhatIsFootzoning from "@/components/what-is-footzoning";
import Experience from "@/components/experience";
import Services from "@/components/services";
import About from "@/components/about";
import Faq from "@/components/faq";
import Booking from "@/components/booking";
import Footer from "@/components/footer";
import MobileBookBar from "@/components/mobile-book-bar";
import StructuredData from "@/components/structured-data";

export default function Home() {
  return (
    <>
      <StructuredData />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-cream"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <WhatIsFootzoning />
        <Experience />
        <Services />
        <About />
        <Faq />
        <Booking />
      </main>
      <Footer />
      <MobileBookBar />
    </>
  );
}
