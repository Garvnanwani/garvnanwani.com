const entries = [
  {
    when: '2021 - Present',
    text: 'Joined Betatest Solutions and now lead engineering as a Tech Lead, building products end to end and orchestrating fleets of AI agents to ship faster.'
  },
  {
    when: 'Aug - 2020',
    text: 'Started writing blogs, sharing my knowledge, and giving back to the community. Got pretty active on twitter, Connected with a lot of like-minded developers, and trying to be an active member of the community as much as I can, also made my blog with the help of Django to share what I learned with the community.'
  },
  {
    when: 'April - 2020',
    text: 'Got hands onto react and nodejs, both are amazing technologies and slowly started getting my hands dirty with MERN stack and learning how to make to full-fledged apps out of it.'
  },
  {
    when: 'Jan - 2020',
    text: 'Started with JavaScript, its a complete language in itself and it took me a while to get on hold with it. Played around with JavaScript, skimmed through its frameworks, and make some small projects out of it.'
  },
  {
    when: '2019',
    text: 'School over, came into college. Started learning web development. Cleared the basics like how the web works, how files are transferred, and all. Then completed an HTML, CSS course and designed some basic websites with it that lacked functionality, and as I knew python I played around with Django and learned a lot about how the backend works'
  },
  {
    when: '2018',
    text: "Started with learning python, my main goal with programming was to create things that could help the masses. Python was a great language to jump on but it didn't teach the basics of how computer work so I learned java and C with it."
  }
]

const Timeline = () => {
  return (
    <section
      aria-labelledby="timeline"
      className="grid gap-8 border-t border-line py-14 md:grid-cols-[14rem_1fr] md:py-20"
    >
      <h2
        id="timeline"
        className="font-display text-3xl font-bold tracking-tight md:sticky md:top-24 md:self-start"
      >
        Timeline
      </h2>
      <ol className="relative border-l border-line">
        {entries.map((entry, i) => (
          <li
            key={entry.when}
            className="relative pb-12 pl-8 last:pb-0 md:pl-10"
          >
            <span
              aria-hidden
              className={`absolute top-2 -left-[5px] h-[9px] w-[9px] rounded-full ring-4 ring-bg ${
                i === 0 ? 'bg-accent' : 'bg-muted'
              }`}
            />
            <h3 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
              {entry.when}
            </h3>
            <p className="mt-2 max-w-2xl font-serif text-lg leading-relaxed text-muted">
              {entry.text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Timeline
