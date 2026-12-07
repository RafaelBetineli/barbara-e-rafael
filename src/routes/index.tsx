import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/wedding/Header";
import { Hero } from "@/components/wedding/Hero";
import { StoryTimeline } from "@/components/wedding/StoryTimeline";
import { CeremonySection } from "@/components/wedding/CeremonySection";
import { ReceptionSection } from "@/components/wedding/ReceptionSection";
import { Gallery } from "@/components/wedding/Gallery";
import { GiftList } from "@/components/wedding/GiftList";
import { RSVPForm } from "@/components/wedding/RSVPForm";
import { GroomsmenSection } from "@/components/wedding/GroomsmenSection";
import { MessageWall } from "@/components/wedding/MessageWall";
import { FAQAccordion } from "@/components/wedding/FAQAccordion";
import { Footer } from "@/components/wedding/Footer";
import { story, reception } from "@/data/wedding";
import { gifts } from "@/data/gifts";
import { galleryImages } from "@/data/gallery";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bárbara & Rafael · 25 de fevereiro de 2028" },
      {
        name: "description",
        content:
          "Casamento de Bárbara e Rafael — 25/02/2028, às 16h30, no Villa Vezzane, em Mairiporã/SP. Confirme sua presença.",
      },
      { property: "og:title", content: "Bárbara & Rafael · 25.02.2028" },
      {
        property: "og:description",
        content: "25 de fevereiro de 2028 · Villa Vezzane, Mairiporã/SP",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background bg-paper-grain text-foreground antialiased">
      <Header />
      <main>
        <Hero />
        {story.length > 0 && <StoryTimeline />}
        <GroomsmenSection />
        <CeremonySection />
        {reception.length > 0 && <ReceptionSection />}
        {galleryImages.length > 0 && <Gallery />}
        {gifts.length > 0 && <GiftList />}
        <RSVPForm />
        <MessageWall />
        <FAQAccordion />
      </main>
      <Footer />
    </div>
  );
}
