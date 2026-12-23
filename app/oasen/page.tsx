import { Suspense } from "react";
import { Metadata } from "next";
import Link from 'next/link'
import Image from "next/image";
import Video from 'next-video';
import { Container } from "../components/container";

import rsaAward from '../assets/oasen/rsaAward.png'
import billboard from '../assets/oasen/billboard.jpg'
import doypack from '../assets/oasen/doypack.jpg'
import process from '../assets/oasen/logo-process.png'
import moisturiser from '../assets/oasen/moisturiser.jpg'
import moisturiserRefill from '../assets/oasen/moisturiserRefill.jpg'
import moodboard from '../assets/oasen/moodboard.png'
import pitch from '../assets/oasen/pitch.png'
import productAd from '../assets/oasen/productAd.jpg'
import productHero from '../assets/oasen/productHero.jpg'
import sachets from '../assets/oasen/sachets.jpg'
import sunscreen from '../assets/oasen/sunscreen.jpg'
import storefront from '../assets/oasen/storefront.jpg'

import fullGraphic from '../../videos/fullGraphic.mp4'
import logo from '../../videos/logo.mp4'
import colourPalette from '../../videos/colourPalette.mp4'

export const metadata: Metadata = {
  title: 'Oasen',
  description: "A sensory-safe skincare brand empowering young neurodiverse individuals, fostering confidence and skin health.",
};

export default function Page() {
  return (
    <>
      <Container className="mb-8 md:mb-12 w-full max-w-full">
          <Video
            className="3xl:rounded-3xl overflow-hidden shadow-xl 3xl:shadow-xl"
            src={fullGraphic}
            autoPlay
            muted
            loop
            playsInline
            controls={false}
          />
      </Container>

      <Container className="my-8">
        <div className="prose max-w-none">
          <h1 className="uppercase">Oasen</h1>
          <div className="md:flex flex-row gap-24">
            <div className="md:w-1/2 my-3 md:my-0">
              <p className="!mt-0">A sensory-safe skincare brand empowering young neurodiverse individuals, fostering confidence and skin health.</p>
              <p className="italic">Branding - Advertising - Motion Graphics</p>
              <h2 className="uppercase">Awarded</h2>
              <Link className="block max-w-80 group" target="_blank" href="https://www.thersa.org/student-design-awards/winners/2023-24/in-your-skin">
                <Image
                  src={rsaAward}
                  alt="RSA Student Design Awards 2024 - Shortlisted, achieved Highly Commended"
                  className="rounded group-hover:opacity-70 bg-brand-off-white"
                  preload
                />
              </Link>
            </div>

            <div className="md:w-1/2 mt-8 md:mt-0">
              <h2 className="uppercase !mt-0">Brief</h2>
              <p>How we might increase the skin confidence of every young person to enable their unique identity to flourish?</p>
              <h2 className="uppercase">Team</h2>
              <p>
                Visual Identity, Advertising, Motion Design - Emily Willis<br />
                3D and Packaging - Julia Barbagallo<br />
                Research and Concept - Julia and Emily
              </p>
              <p><b>TOOLS:</b> Photoshop, After Effects, Illustrator</p>
            </div>
          </div>
        </div>
      </Container>

      <Container className="my-8">
        <Image
          aria-describedby="pitch"
          src={pitch}
          alt="The Solution: the problem, process and proposal behind Oasen, set on purple, coral and yellow blob shapes"
          className="rounded-3xl w-full h-auto"
        />
        <div className="sr-only" id="pitch">
          <h2>The Solution</h2>
          <h3>Problem</h3>
          <p>Positive self-esteem is a challenge for many young neurodivergent individuals. The sensory sensitivities and differences those with autism and ADHD face impact their skin and comfort. From textural aversions toward certain skincare products, to sensory overwhelm during in-store experiences, neurodivergent sensory differences are overlooked.</p>
          <h3>Process</h3>
          <p>Investigating through research and questionnaires we discovered 83.3% of respondents also struggled with discomfort from certain textures against skin, with 72.2% experiencing low skin confidence. Further research showed that public perceptions of neurodiverse individuals are largely negative; respondents worrying that they appear weird, difficult or annoying to neurotypicals.</p>
          <h3>Proposal</h3>
          <p>To empower people with sensory differences, we decided to create a sensory-safe skincare brand - Oasen. Launching a series of low-sensory pop-up stores in major cities, providing refuge from the hustle and bustle - giving neurodivergents a safe space and a chance to connect with others that share the same issues.</p>
        </div>
      </Container>

      <Container className="mt-8 mb-16">
        <div className="prose">
          <h2 className="uppercase">Visual Identity</h2>
        </div>
        <div className="grid grid-cols-6 gap-6 sm:gap-x-12 sm:gap-y-8">
          <div className="col-span-6 md:col-span-3">
            <Video
              src={logo}
              className="rounded-3xl overflow-hidden"
              autoPlay
              muted
              loop
              playsInline
              controls={false}
            />
          </div>
          <div className="col-span-6 md:col-span-3">
            <Image src={process} alt="Oasen logo development, from pencil and ink sketches to hand-drawn lettering, colour tests and the final gradient ring logo" />
          </div>
          <div className="col-span-6 md:col-span-3">
            <Image src={moodboard} alt="Oasen moodboard of sunset skies, a starry night, lavender fields and brand designs in pinks, purples and oranges" />
          </div>
          <div className="col-span-6 md:col-span-3">
            <Video
              src={colourPalette}
              className="rounded-3xl overflow-hidden"
              autoPlay
              muted
              loop
              playsInline
              controls={false}
            />
          </div>
        </div>
      </Container>

      <Container className="mt-8 mb-16">
        <div className="grid grid-cols-6 gap-6 sm:gap-x-12 sm:gap-y-8">
          <div className="col-span-6 md:col-span-3 prose">
            <h3 className="uppercase">Logo and Type</h3>
            <p>Oasen (Oasis) - a sanctuary. I brought the name into the logo through the soft oasis shape.</p>
            <p>I hand-lettered &apos;Oasen&apos; and chose a simple secondary typeface to compliment the lettering.</p>
          </div>
          <div className="col-span-6 md:col-span-3 prose">
            <h3 className="uppercase">Colour</h3>
            <p>We opted for a soft sunset-inspired palette, avoiding bright and overstimulating colours.</p>
            <h3 className="uppercase">Illustration</h3>
            <p>The blob illustrations were inspired by lava lamps - a visual stim tool for neurodiverse individuals.</p>
          </div>
        </div>
      </Container>

      <Container className="mt-8 mb-16">
        <div className="prose">
          <h2 className="uppercase">Pop-up Store and Product Advertising</h2>
        </div>
        <div className="grid grid-cols-6 gap-6 sm:gap-x-12 sm:gap-y-8">
          <div className="col-span-6">
            <Image src={storefront} alt="Oasen pop-up store with a purple window display covered in colourful blobs, showing a young person with freckles and the words Coming soon 15/05, London’s calmest shopping experience" className="w-full h-full rounded-3xl" />
          </div>
          <div className="col-span-2">
            <Image alt="Oasen poster reading Nourish and Soothe, with a person smoothing moisturiser onto their cheek beside a purple moisturiser jar" src={productAd} className="rounded-3xl h-full w-full object-cover"></Image>
          </div>
          <div className="col-span-4">
            <Image alt="Oasen bus stop poster advertising the pop-up store, with a young person resting their chin in their hand, framed by colourful blobs" src={billboard} className="rounded-3xl h-full w-full object-cover object-left"></Image>
          </div>

          <div className="col-span-3 sm:col-span-2">
            <Image alt="White Oasen Calming Cleanser refill pouch with a yellow cap and colourful blobs down one side" src={doypack} className="rounded-3xl w-full h-auto"></Image>
          </div>
          <div className="col-span-3 sm:col-span-2">
            <Image alt="Three purple Oasen moisturiser refill pots, with picture instructions for refilling on their lids" src={moisturiserRefill} className="rounded-3xl w-full h-auto"></Image>
          </div>
          <div className="col-span-3 sm:col-span-2">
            <Image alt="White Oasen moisturiser box with a sunset gradient side and a logo-shaped window showing the purple jar inside" src={moisturiser} className="rounded-3xl w-full h-auto"></Image>
          </div>

          <div className="col-span-3 sm:col-span-3">
            <Image alt="Yellow Oasen SPF 50 sunscreen tube beside its box, which is printed with affirmations, directions and ingredients" src={sunscreen} className="rounded-3xl w-full h-auto"></Image>
          </div>
          <div className="col-span-6 sm:col-span-3">
            <Image alt="Oasen sample sachets: purple moisturiser, pink calming cleanser and yellow SPF 50 sunscreen" src={sachets} className="rounded-3xl w-full h-auto"></Image>
          </div>
        </div>
      </Container>
    </>
  );
}
