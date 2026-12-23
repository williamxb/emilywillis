import { Suspense } from "react";
import { Metadata } from "next";
import Image from "next/image";
import Video from "next-video";
import { Container } from "../components/container";
import { ProjectCarousel } from "../components/projectCarousel";

import book from '../../videos/Big Book Gif slow.mp4'
import cover from '../assets/cautionary-tales-for-children/talesCover.jpg'
import layout from '../assets/cautionary-tales-for-children/layout.jpg'
import moodboard from '../assets/cautionary-tales-for-children/moodboard.jpg'
import bookPage13 from '../assets/cautionary-tales-for-children/talesPage13.jpg'
import bookPage19 from '../assets/cautionary-tales-for-children/talesPage19.jpg'
import bookPage20 from '../assets/cautionary-tales-for-children/talesPage20.jpg'
import bookPage27 from '../assets/cautionary-tales-for-children/talesPage27.jpg'
import bookPage29 from '../assets/cautionary-tales-for-children/talesPage29.jpg'
import bookPage37 from '../assets/cautionary-tales-for-children/talesPage37.jpg'

export const metadata: Metadata = {
  title: 'Cautionary Tales for Children',
  description:
    "Group Project / Layout Design / Cover Design / Art Design / Print",
};

export default function Page() {
  const bookImages = [
    { src: bookPage13, alt: "Book spread of a freckled boy crawling away in terror as a roaring lion bites his foot. Text: With open Jaws, a Lion sprang, And hungrily began to eat The Boy: beginning at his feet." },
    { src: bookPage19, alt: "Book spread filled by a red and orange explosion. Text: Exploded with a loud report!" },
    { src: bookPage20, alt: "Book spread of a townhouse with its side torn away and collapsing into rubble, beside verse describing how the house fell into Savile Row." },
    { src: bookPage27, alt: "Book spread of a cracked stone bust crushing a girl with button eyes, surrounded by splashes of red. Text: And Down it came! It knocked her flat! It laid her out! She looked like that." },
    { src: bookPage29, alt: "Book spread of dark, ghostly heads with blank white eyes, scattered around verse about children who swore never to slam the door again." },
    { src: bookPage37, alt: "Book spread of a hand holding a lit match, its flames spreading to a burning mansion. Text: That Night a Fire did break out - You should have heard Matilda Shout!" },
  ];

  return (
    <>
      <Container className="mb-8 md:mb-12 !w-full !max-w-full">
        <Video
          className="3xl:rounded-3xl overflow-hidden shadow-xl 3xl:shadow-xl content-center"
          src={book}
          autoPlay
          muted
          loop
          playsInline
          controls={false}
        />
    </Container>

      <Container className="my-8">
        <div className="prose max-w-none">
          <h1 className="uppercase">Cautionary Tales for Children</h1>
          <div className="md:flex flex-row gap-24">
            <div className="md:w-1/2 my-3 md:my-0">
              <p className="!mt-0">A true crime inspired version of Hilaire Belloc&apos;s Cautionary Tales for Children, laid out and illustrated as if it were the diary of a murderer.</p>
              <p className="italic">Publication Design - Cover Design - Art Direction</p>
              <p><b>TOOLS:</b> InDesign, Photoshop</p>
            </div>

            <div className="md:w-1/2 mt-8 md:mt-0">
              <h2 className="uppercase !mt-0">Brief:</h2>
              <p>Produce a version of Hilaire Belloc&apos;s Cautionary Tales for Children suitable for an adult audience.</p>
              <h2 className="uppercase">Team:</h2>
              <p>
                Cover Design: Emily Willis<br />
                Layout Design: Emily Willis and Katherine Sheldon<br />
                Illustration: Grace Bradshaw, Amy Calladine and Dulcie Lanaghan<br />
                Typography: Tobias Benedikt Reif
              </p>
            </div>
          </div>
        </div>
      </Container>

      <Container className="my-8">
        <div className="prose">
          <h2 className="uppercase">Book Images</h2>
        </div>
        <ProjectCarousel images={bookImages} themeColor="var(--color-brand-raisin)" />
      </Container>

      <Container className="my-8">
        <div className="prose">
          <h2 className="uppercase">Cover Design</h2>
        </div>

        <Image
          src={cover}
          className="rounded-3xl w-full h-auto"
          alt="Full book cover. The front has a girl with button eyes, a stitched mouth and a red bow under the handwritten title; the back has the blurb on burnt-edged paper."
        />
      </Container>

      <Container className="mt-8 mb-16">
        <div className="prose">
          <h2 className="uppercase">Process</h2>
        </div>

        <div className="grid grid-cols-6 gap-6 sm:gap-x-12 sm:gap-y-8">
          <div className="col-span-6 md:col-span-3">
            <Image
              src={moodboard}
              alt="Moodboard of inky, twisted portraits, scrawled diary pages and work by illustrators such as Stephen Gammell"
              className="bg-white rounded-3xl"
            />
          </div>
          <div className="col-span-6 md:col-span-3">
            <Image
              src={layout}
              alt="Hand-drawn thumbnail sketches planning the page layouts for the Godolphin, Jim, George, Rebecca and Matilda stories"
              className="rounded-3xl"
            />
          </div>
        </div>
      </Container>
    </>
  );
}
