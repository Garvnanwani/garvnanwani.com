import Atropos from 'atropos/react'
import Image from 'next/image'
import Container from '@/components/Container'

export default function About() {
  return (
    <Container
      title="About - Garv nanwani"
      description="About Garv nanwani, his career, experiece and personal life journey."
    >
      <div className="w-full mx-auto mt-5 md:mt-15 md:mb-20 md:max-w-5xl">
        <div className="w-20 h-1 mb-5 bg-secondary"></div>
        <h1 className="mb-10 text-3xl font-bold tracking-tight text-black md:text-5xl dark:text-white">
          About me
        </h1>
        <div className="justify-center gap-10 lg:flex">
          <Atropos className="my-atropos" rotateTouch="scroll-y">
            <Image
              src="/mypic2.jpg"
              alt="garv nanwani"
              width={450}
              height={450}
            />
          </Atropos>
          <div className="max-w-xl mt-10 text-xl lg:mt-0">
            <div className="mb-7">
              Hey, My name is Garv Nanwani and I am a Tech Lead at Betatest
              Solutions, based in
              <span> New Delhi.</span>
            </div>
            <div className="mb-7">
              My fields of interest are programming and psychology. I have been
              coding for over 8 years now. I love designing and building full
              stack applications end to end, and lately I spend most of my time
              leading engineering and orchestrating AI agents to ship faster.{' '}
            </div>
            <div className="mb-7">
              I also write technical articles related to development and
              programming in general.
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}
