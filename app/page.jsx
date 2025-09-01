import Image from "next/image";
import { BookOpen, StickyNote } from 'lucide-react';
import CardSlider from "./Components/officerscard";
import ResourceCategories from "./Components/ResCat";
import Talktous from "./Components/talktous";
import UpcomingEvents from "./Components/Upcoming";


export default function Home() {
  return (
    <>
      <Talktous />
      <ResourceCategories />

      {/* Officials apge */}

      <section className="bg-gray-500 w-full">
        <CardSlider />
      </section>

      <section>
        <UpcomingEvents />

      </section>

    </>
  );
}
