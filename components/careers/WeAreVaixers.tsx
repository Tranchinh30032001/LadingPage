import Image from "next/image";
import { FadeIn, ScaleIn } from "../ui/motion-wrapper";

interface GalleryImage {
  src: string;
  alt: string;
}

interface WeAreVaixersProps {
  translations: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    card: {
      title1: string;
      title2: string;
      description: string;
    };
  };
  images?: {
    office?: string;
    anniversary?: string;
    teamIndoor?: string;
    teamBeach?: string;
    meeting?: string;
    event?: string;
    employees?: string;
    teamFive?: string;
    teamBuilding?: string;
  };
}

export function WeAreVaixers({ translations: t, images = {} }: WeAreVaixersProps) {
  const {
    office = "/images/careers/gallery/gallery-careers1.jpg",
    anniversary = "/images/careers/gallery/gallery-careers2.jpg",
    teamIndoor = "/images/careers/gallery/gallery-careers3.jpg",
    teamBeach = "/images/careers/gallery/gallery-careers4.jpg",
    meeting = "/images/careers/gallery/gallery-careers5.jpg",
    event = "/images/careers/gallery/gallery-careers6.jpg",
    employees = "/images/careers/gallery/gallery-careers7.jpg",
    teamFive = "/images/careers/gallery/gallery-careers8.jpg",
    teamBuilding = "/images/careers/gallery/gallery-careers9.jpg"
  } = images;

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container">
        {/* Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#4A4A4A] mb-3">
              {t.title} <span className="text-primary">{t.titleHighlight}</span> !
            </h2>
            <p className="text-[#7A7A7A] text-sm md:text-base max-w-2xl mx-auto">
              {t.subtitle}
            </p>
          </div>
        </FadeIn>

        {/* Gallery Grid */}
        <div className="flex flex-col gap-4">
          {/* Row 1: 2 small images + text card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Office image */}
            <ScaleIn delay={0.2}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src={office || "/placeholder.svg"}
                  alt="VAIX Office"
                  fill
                  className="object-cover"
                />
              </div>
            </ScaleIn>

            {/* Anniversary image */}
            <ScaleIn delay={0.3}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src={anniversary || "/placeholder.svg"}
                  alt="VAIX Anniversary"
                  fill
                  className="object-cover"
                />
              </div>
            </ScaleIn>

            {/* Text Card */}
            <FadeIn delay={0.4} direction="right">
              <div className="flex items-center justify-center aspect-[4/3] rounded-lg bg-[#565656] p-6">
                <div className="text-center">
                  <h3 className="text-primary font-bold text-lg md:text-xl mb-10 text-right flex flex-col">
                    <span>{t.card.title1}</span>
                    <span>{t.card.title2}</span>
                  </h3>
                  <p className="text-sm leading-relaxed text-right text-white">
                    {t.card.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Row 2: 2 large team photos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Team Indoor */}
            <ScaleIn delay={0.3}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
                <Image
                  src={teamIndoor || "/placeholder.svg"}
                  alt="VAIX Team Indoor"
                  fill
                  className="object-cover"
                />
              </div>
            </ScaleIn>

            {/* Team Beach */}
            <ScaleIn delay={0.4}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
                <Image
                  src={teamBeach || "/placeholder.svg"}
                  alt="VAIX Team Beach"
                  fill
                  className="object-cover"
                />
              </div>
            </ScaleIn>
          </div>

          {/* Row 3: 3 medium images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Meeting */}
            <ScaleIn delay={0.2}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src={meeting || "/placeholder.svg"}
                  alt="VAIX Meeting"
                  fill
                  className="object-cover"
                />
              </div>
            </ScaleIn>

            {/* Event */}
            <ScaleIn delay={0.3}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src={event || "/placeholder.svg"}
                  alt="VAIX Event"
                  fill
                  className="object-cover"
                />
              </div>
            </ScaleIn>

            {/* Employees */}
            <ScaleIn delay={0.4}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src={employees || "/placeholder.svg"}
                  alt="VAIX Employees"
                  fill
                  className="object-cover"
                />
              </div>
            </ScaleIn>
          </div>

          {/* Row 4: 2 large images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Team Five */}
            <ScaleIn delay={0.3}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
                <Image
                  src={teamFive || "/placeholder.svg"}
                  alt="VAIX Team Celebration"
                  fill
                  className="object-cover"
                />
              </div>
            </ScaleIn>

            {/* Team Building */}
            <ScaleIn delay={0.4}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
                <Image
                  src={teamBuilding || "/placeholder.svg"}
                  alt="VAIX Team Building"
                  fill
                  className="object-cover"
                />
              </div>
            </ScaleIn>
          </div>
        </div>
      </div>
    </section>
  );
}
