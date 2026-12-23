import * as React from "react";
import { Metadata } from "next";
import Image from "next/image";
import Video from 'next-video';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/scrollbar';
import { Container } from "../components/container";
import { ProjectCarousel } from "../components/projectCarousel";

import zophosWebsite from '../../videos/zophos-website.mov' 

import book from '../assets/zophos/book.jpg'
import dawn from '../assets/zophos/dawn.jpg'
import discover from '../assets/zophos/discover.jpg'
import dusk from '../assets/zophos/dusk.jpg'

import websiteBooking from '../assets/zophos/book.jpg'
import websiteDiscover from '../assets/zophos/discover.jpg'
import websiteDawnExperience from '../assets/zophos/dawn.jpg'
import dawnExperience from '../assets/zophos/dawnExperience.png'
import websiteDuskExperience from '../assets/zophos/dusk.jpg'
import duskExperience from '../assets/zophos/duskExperience.png'
import websiteMockup from '../assets/zophos/websiteMockup.png'
import brand from '../assets/zophos/brand.png'
import experiences from '../assets/zophos/experiences.jpg'
import home from '../assets/zophos/home.jpg'
import illustrationCastle from '../assets/zophos/illustrationCastle.jpg'
import illustrationDawn from '../assets/zophos/illustrationDawn.jpg'
import illustrationDawnCastle from '../assets/zophos/illustrationDawnCastle.jpg'
import illustrationTent from '../assets/zophos/illustrationTent.jpg'
import insight from '../assets/zophos/insight.png'
import mainImage from '../assets/zophos/main.png'
import moodboard from '../assets/zophos/moodboard.png'
import palette from '../assets/zophos/palette.jpg'
import poster from '../assets/zophos/poster.jpg'
import process from '../assets/zophos/process.png'

export const metadata: Metadata = {
  title: 'Zophos',
  description: "A visual identity for a rare natural ghost experience; The Drosoulites of Crete.",
};

export default function Page() {
  const illustrationImages = [
    { src: illustrationDawn, alt: "Embroidery-style illustration of the ghost army, on foot and horseback, in cream stitches on bright blue" },
    { src: illustrationDawnCastle, alt: "Embroidery-style illustration of a castle beside a rising sun and waves, in cream stitches on bright blue" },
    { src: illustrationCastle, alt: "Embroidery-style illustration of a castle under a crescent moon, in cream stitches on dark purple" },
    { src: illustrationTent, alt: "Embroidery-style illustration of ghostly figures standing around a tent, in cream stitches on dark purple" },
  ];

  // Shared by the mobile and desktop layouts
  const websiteAlt = {
    home: "Zophos website home page, titled The Drosoulites Experience, with a Book Now button above a stitched orange and blue ghost army",
    experiences: "Zophos website page for choosing between the Dawn Experience and the Dusk Experience",
    dawn: "Zophos website Dawn Experience page, with a stitched trail linking a minibus, castle at sunrise and ghost army",
    dusk: "Zophos website Dusk Experience page, with a stitched trail linking a minibus, castle by moonlight, beach camp and ghost army",
    discover: "Zophos website Discover page, covering the history of the Drosoulites, Sfakia in Crete, the two experiences and reviews",
    booking: "Zophos website booking form, beside a stitched castle, sun and ghostly figure",
  };

  return (
    <>
      <Container className="mb-8 md:mb-12 !w-full !max-w-full">
        <Image
          src={mainImage}
          alt="Zophos: The Drosoulites logo in cream on dark purple, above a stitched army of ghostly soldiers"
          className="w-full h-auto 3xl:rounded-3xl"
          loading="eager"
        />
      </Container>

      <Container className="my-8">
        <div className="prose max-w-none">
          <h1 className="uppercase">Zophos</h1>
          <div className="md:flex flex-row gap-24">
            <div className="md:w-1/2 my-3 md:my-0">
              <p className="!mt-0">A visual identity for a rare natural ghost experience; The&nbsp;Drosoulites&nbsp;of&nbsp;Crete.</p>
              <p className="italic">Branding - Website Design - Illustration</p>
            </div>

            <div className="md:w-1/2 mt-8 md:mt-0">
              <h2 className="uppercase !mt-0">Brief</h2>
            <p>“How can we unlock rarity as a journey into the extroadinary?” Pearlfisher Fresh Pearls 2024.</p>
            <p><b>TOOLS:</b> Photoshop, Illustrator, Figma</p>
            </div>
          </div>
        </div>
      </Container>

      <Container className="my-8">
        <Image
          src={insight}
          alt="Insight: the Drosoulites, or dew shadows, are a ghost army said to march on Frangokastello Castle in Sfakia, Crete, at dawn around May each year. Zophos invites young travellers on an overnight expedition to see them."
          className="rounded-3xl w-full h-auto"
        />
      </Container>

      <Container className="my-8">
        <div className="prose">
          <h2 className="uppercase me-8!">The Experiences</h2>
          <div className="grid sm:grid-cols-2 gap-12">
            <div>
              <Image
                src={dawnExperience}
                alt="Dawn Experience: a minibus pick-up at 4:30am, ghost viewing by the castle at around 6am, then a historical tour and Cretan breakfast on the beach, illustrated in stitches"
                className="rounded-3xl w-full h-auto"
              />
            </div>
            <div>
              <Image
                src={duskExperience}
                alt="Dusk Experience: a minibus pick-up at 7pm, a candle-lit castle tour, ghost stories around the fire pit and a night camping on the beach before the dawn viewing, illustrated in stitches"
                className="rounded-3xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </Container>

      <Container className="my-8">
        <div className="prose">
          <h2 className="uppercase me-8!">Visual Identity</h2>
          <div className="grid sm:grid-cols-2 gap-12">
            <Image
              src={brand}
              alt="Zophos logo: a castle tower, a rising sun and two waves above the name Zophos, The Drosoulites"
              className="bg-white rounded-3xl w-full h-auto"
            />
            <Image
              src={moodboard}
              alt="Zophos moodboard of Cretan fresco art, white embroidery stitches, an orange sunset over the sea, octopus patterns and serif lettering"
              className="bg-white rounded-3xl w-full h-auto"
            />
            <Image
              src={process}
              alt="Zophos logo development, from pen sketches and typeface tests to the final castle, sun and sea logo"
              className="bg-white rounded-3xl w-full h-auto"
            />
            <div className="prose">
              <h3 className="uppercase">Logo and Type:</h3>
              <p>Zophos means &apos;darkness&apos; in Greek. The logo design shows the castle, sunrise, and sea. These elements encompass the environment of the experience.</p>
              <p>I chose a serif type for the logo and main headers to create a sense of luxury, pairing it with a sans serif to maintain modernity.</p>
            </div>
          </div>
        </div>
      </Container>

      <Container className="my-8">
        <div className="prose">
          <div className="grid sm:grid-cols-2 gap-12">
            <div className="prose">
              <h3 className="uppercase">Colour:</h3>
              <p>The colour palette has rich tones, drawn from the shades of the sunrise, sea, and Cretean art. I wanted to keep it dark yet bold, to attract a younger audience.</p>
              <h3 className="uppercase">Illustration:</h3>
              <p>The hand-switched appearance of the ghost illustrations were inspired by Cretean embroidery.</p>
            </div>
            <Image
              src={palette}
              alt="Zophos colour palette: Russian Violet, Celestial Blue, Parchment and Burnt Orange"
              className="bg-white rounded-3xl w-full h-auto"
            />
          </div>
        </div>
      </Container>

      <Container className="my-8">
        <ProjectCarousel images={illustrationImages} />
      </Container>

      <Container className="my-8">
        <Image
          src={poster}
          alt="Zophos street poster reading Legends unveiled with the rising sun, with stitched orange ghost soldiers on dark purple"
          className="rounded-3xl w-full h-auto"
        />
      </Container>

      <Container className="mt-8 mb-16">
        <div className="prose">
          <h2 className="uppercase me-8!">Website</h2>
        </div>

        <div className="grid grid-cols-6 gap-6 sm:gap-x-12 sm:gap-y-8 mb-6 sm:mb-8">
          <div className="col-span-6">
            <Image src={websiteMockup} alt="Zophos website home page on a laptop, surrounded by the other page designs in blue, purple and orange" className="w-full h-full rounded-3xl" />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden flex flex-col gap-6">
          <Image src={home} alt={websiteAlt.home} className="w-full rounded-3xl" />
          <Image src={experiences} alt={websiteAlt.experiences} className="w-full rounded-3xl" />
          <Image src={websiteDawnExperience} alt={websiteAlt.dawn} className="w-full rounded-3xl" />
          <Image src={websiteDuskExperience} alt={websiteAlt.dusk} className="w-full rounded-3xl" />
          <Image src={websiteDiscover} alt={websiteAlt.discover} className="w-full rounded-3xl" />
          <Image src={websiteBooking} alt={websiteAlt.booking} className="w-full rounded-3xl" />
        </div>

        {/* Desktop Layout (Masonry) */}
        <div className="hidden md:flex flex-row gap-12">
          <div className="w-1/2 flex flex-col gap-8">
            <Image src={home} alt={websiteAlt.home} className="w-full rounded-3xl" />
            <Image src={websiteDawnExperience} alt={websiteAlt.dawn} className="w-full rounded-3xl" />
            <Image src={websiteDiscover} alt={websiteAlt.discover} className="w-full rounded-3xl" />
          </div>
          <div className="w-1/2 flex flex-col gap-8">
            <Image src={experiences} alt={websiteAlt.experiences} className="w-full rounded-3xl" />
            <Image src={websiteDuskExperience} alt={websiteAlt.dusk} className="w-full rounded-3xl" />
            <Image src={websiteBooking} alt={websiteAlt.booking} className="w-full rounded-3xl" />
          </div>
        </div>
      </Container>
    </>
  );
}
