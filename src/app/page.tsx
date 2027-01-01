import Hero from "@/components/Hero";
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
      <Gatherings showHours={false} />
      <HomeAbout />
      <HomeGalleryTeaser />
      <Gazette />
    </>
  );
}
