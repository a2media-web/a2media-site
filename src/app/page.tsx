import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import Pain from "@/components/sections/Pain";
import CloseFaster from "@/components/sections/CloseFaster/CloseFaster";
import LogoStrip from "@/components/sections/LogoStrip";
import Receipts from "@/components/sections/Receipts";
import ScrubReel from "@/components/mockups/ScrubReel";
import SalesCycle from "@/components/sections/SalesCycle";
import StickyCurtain from "@/components/sections/StickyCurtain";
import Process from "@/components/sections/Process";
import Team from "@/components/sections/Team";
import ComparisonTable from "@/components/sections/ComparisonTable";
import ClientTestimonials from "@/components/sections/ClientTestimonials";
import Pricing from "@/components/sections/Pricing";
import Guarantee from "@/components/sections/Guarantee";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import TrailingTestimonial from "@/components/sections/TrailingTestimonial";
import Footer from "@/components/sections/Footer";
import PrintJobPopup from "@/components/popups/PrintJobPopup";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  faqSchema,
  videoObjectSchemas,
  caseStudiesItemListSchema,
  breadcrumbSchema,
} from "@/components/seo/schemas";
import { FAQ_PLAIN, SCRUB_VIDEOS } from "@/components/sections/FAQ/_shared";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const pageSchemas = [
    breadcrumbSchema,
    faqSchema(FAQ_PLAIN),
    caseStudiesItemListSchema,
    ...videoObjectSchemas(SCRUB_VIDEOS),
  ];

  return (
    <BookingProvider>
      <Nav />
      <Hero />
      <Pain />
      <CloseFaster />
      <LogoStrip />
      <Receipts />
      <ScrubReel />
      <SalesCycle />
      <StickyCurtain />
      <Process />
      <Team />
      <ComparisonTable />
      <ClientTestimonials />
      <Pricing />
      <Guarantee />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <TrailingTestimonial />
      <Footer />
      <PrintJobPopup />
      <JsonLd data={pageSchemas} />
    </BookingProvider>
  );
}
