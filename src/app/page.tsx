import Hero from "@/components/Hero";
import Greenhouse from "@/components/Greenhouse";
import Ticket from "@/components/Ticket";
import Gatherings from "@/components/Gatherings";
import HomeAbout from "@/components/HomeAbout";
import HomeGalleryTeaser from "@/components/HomeGalleryTeaser";
import Gazette from "@/components/Gazette";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticket />
      <Greenhouse />
      <Gatherings showHours={false} />
      <HomeAbout />
      <HomeGalleryTeaser />
      <Gazette />
    </>
  );
}
