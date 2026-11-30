const skills = [
  'React', 'JavaScript', 'Tailwind CSS', 'CSS', 'Bootstrap',
  'Node.js', 'Express', 'Python', 'Django', 'Java', 'Spring Boot', 'C#', '.NET',
  'MongoDB', 'PostgreSQL', 'SQL Server', 'Oracle', 'JWT',
  'Kotlin', 'Android', 'Jetpack Compose', 'Retrofit', 'Google Maps SDK',
  'Expo', 'Docker', 'Git / GitHub', 'GitHub Actions', 'Figma',
]

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="font-display text-2xl font-bold">Skills</h2>
      <div className="mt-6 flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-md border border-white/10 bg-bg-soft px-3 py-1.5 font-mono text-sm text-ink-soft"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}
