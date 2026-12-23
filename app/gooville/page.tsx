import { Suspense } from "react";
import { Metadata } from "next";
import Image from "next/image";
import Video from "next-video";
import { Container } from "../components/container";

import animation from '../../videos/goovilleAnimation.mp4'
import mindmap from '../assets/gooville/mindmap.png'
import storyboard from '../assets/gooville/storyboard.png'

export const metadata: Metadata = {
  title: 'Gooville',
  description: "A theoretical Cadbury Creme Egg social media campaign (pre rebrand) exploding the chocolatey world of Gooville."
};

export default function Page() {
  return (
    <>
      <Container className="mb-8 md:mb-12 !w-full !max-w-full">
        <Video
          className="3xl:rounded-3xl overflow-hidden shadow-xl 3xl:shadow-xl"
          src={animation}
          loop
          controls />
      </Container>

      <Container className="my-8">
        <div className="prose max-w-none">
          <h1 className="uppercase">Gooville</h1>
          <div className="md:flex flex-row gap-24">
            <div className="md:w-1/2 my-3 md:my-0">
              <p className="!mt-0">A theoretical Cadbury Creme Egg social media campaign (pre rebrand) exploding the chocolatey world of Gooville.</p>
              <p className="italic">Advertising - Animation - Social Media</p>
            </div>

            <div className="md:w-1/2 mt-8 md:mt-0">
              <h3 className="uppercase !mt-0">Brief:</h3>
              <p>Produce an animated advert for Cadbury Creme Egg that is 1s or under for social media.</p>
              <p><b>TOOLS:</b> Photoshop, After Effects</p>
            </div>
          </div>
        </div>
      </Container>

      <Container className="mt-8 mb-16">
        <div className="prose">
          <h2 className="uppercase">Process and Storyboard</h2>
        </div>

        <div className="grid grid-cols-6 gap-6 sm:gap-x-12 sm:gap-y-8">
          <div className="col-span-6 md:col-span-3">
            <Image
              src={mindmap}
              alt="Handwritten mind map of Creme Egg advert ideas, including Gooville, a town full of goo, and the word goopendous"
              className="rounded-3xl"
            />
          </div>
          <div className="col-span-6 md:col-span-3">
            <Image
              src={storyboard}
              alt="Pencil storyboard for the advert: egg characters celebrate Easter in Gooville, a giant hand grabs one, the others explode into goo, and it ends on the word Goopendous"
              className="rounded-3xl"
            />
          </div>
        </div>
      </Container>
    </>
  );
}
