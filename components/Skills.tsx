const groups = [
  {
    title: 'Languages',
    items: [
      { name: 'Python', icon: '/python.svg' },
      { name: 'Javascript', icon: '/javascript.svg' },
      { name: 'Typescript', icon: '/typescript.svg' }
    ]
  },
  {
    title: 'Technologies',
    items: [
      { name: 'React', icon: '/reactjs.svg' },
      { name: 'Django', icon: '/django.svg' },
      { name: 'Node js', icon: '/node-js.svg' }
    ]
  },
  {
    title: 'Tools',
    items: [
      { name: 'Vs code', icon: '/vscode.svg' },
      { name: 'Git', icon: '/git.svg' },
      { name: 'Figma', icon: '/figma.svg' }
    ]
  }
]

const Skills = () => {
  return (
    <section
      aria-labelledby="skills"
      className="grid gap-8 border-t border-line py-14 md:grid-cols-[14rem_1fr] md:py-20"
    >
      <h2
        id="skills"
        className="font-display text-3xl font-bold tracking-tight"
      >
        Skills
      </h2>
      <div className="grid gap-10 sm:grid-cols-3">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 text-[0.95rem] text-muted">{group.title}</h3>
            <ul className="space-y-3">
              {group.items.map((item) => (
                <li key={item.name} className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-surface">
                    <img
                      src={item.icon}
                      alt=""
                      loading="lazy"
                      className="h-6 w-6 object-contain"
                    />
                  </span>
                  <span className="font-medium">{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
