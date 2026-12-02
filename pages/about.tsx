import Image from 'next/image'
import Container from '@/components/Container'
import PageHeader from '@/components/PageHeader'

export default function About() {
  return (
    <Container
      title="About - Garv nanwani"
      description="About Garv nanwani, his career, experiece and personal life journey."
    >
      <PageHeader title="About me" />
      <div className="grid gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-5">
          <Image
            src="/mypic2.jpg"
            alt="Garv Nanwani"
            width={1535}
            height={2048}
            priority
            sizes="(min-width: 768px) 40vw, 100vw"
            className="aspect-[4/5] w-full rounded-[2rem] object-cover"
          />
        </div>
        <div className="space-y-6 font-serif text-[1.375rem] leading-relaxed md:col-span-7 md:pt-2">
          <p>
            Hey, My name is Garv Nanwani and I am a Tech Lead at Betatest
            Solutions, based in New Delhi.
          </p>
          <p>
            My fields of interest are programming and psychology. I have been
            coding for over 8 years now. I love designing and building full
            stack applications end to end, and lately I spend most of my time
            leading engineering and orchestrating AI agents to ship faster.
          </p>
          <p>
            I also write technical articles related to development and
            programming in general.
          </p>
        </div>
      </div>
    </Container>
  )
}
