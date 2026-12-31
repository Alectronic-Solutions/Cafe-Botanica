import Hero from "@/components/Hero";
import Ticket from "@/components/Ticket";
import Gatherings from "@/components/Gatherings";
import HomeAbout from "@/components/HomeAbout";
import HomeGalleryTeaser from "@/components/HomeGalleryTeaser";
import Gazette from "@/components/Gazette";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticket />
      <RevealOnScroll direction="up" threshold={0.08}>
        <Gatherings showHours={false} />
      </RevealOnScroll>
      <RevealOnScroll direction="fade">
        <HomeAbout />
      </RevealOnScroll>
      <RevealOnScroll direction="up" threshold={0.08}>
        <HomeGalleryTeaser />
      </RevealOnScroll>
      <RevealOnScroll direction="up" threshold={0.06}>
        <Gazette />
      </RevealOnScroll>
    </>
  );
}
