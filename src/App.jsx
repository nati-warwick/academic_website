import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowUp, Download, Github, GraduationCap, Linkedin, Mail, Moon, Sun } from 'lucide-react'
import { profiles, publications } from './research'

const experience = [
  ['2026 – Present', 'Reinforcement Learning Engineer', 'VSIM',
    'I use vision-language and vision-language-action models to plan long-horizon tasks and coordinate the robot policies that carry out each step. I integrate GPU physics into VLearn, where I train policies for the Unitree Go2, G1 and X-Trainer across thousands of parallel simulations. I test navigation on the G1 and object manipulation on the X-Trainer, comparing live telemetry with simulated behaviour.'],
  ['2022 – 2026', 'PhD Researcher', 'University of Warwick',
    'My research on offline and offline-to-online reinforcement learning led to first-author papers at AAMAS 2025 and ICLR 2026. I built reproducible PyTorch benchmarks for MuJoCo control tasks, trained agents on GPUs and used Weights & Biases to compare results across ablation studies. I also mentored PhD students on framing research questions and designing experiments.'],
  ['2021 – 2022', 'Data Scientist (Consultant)', 'Kainos',
    'I built machine learning pipelines in TensorFlow and NumPy that helped clients understand how their models made predictions. I was the first person at Kainos to earn the Google Cloud Professional Machine Learning Engineer certification.'],
  ['2018 – 2020', 'Quantitative Researcher', 'Superbet',
    'I built low-latency Bayesian models to price betting markets for basketball, cricket and handball. I worked with engineers to deploy the models on AWS and integrate their predictions into trading systems.'],
]
const education = [
  ['2022 – 2026', 'PhD in Reinforcement Learning', 'University of Warwick',
    'How can agents use past experience to learn with fewer trials? I developed methods that help agents identify promising next states from records with missing actions and use uncertainty to decide when to rely on familiar behaviour.',
    { label: 'PhD thesis', title: 'From Datasets to Decisions: Leveraging Data for Efficient Online Reinforcement Learning' }],
  ['2014 – 2018', 'MEng in Information Engineering · Honours with Merit', 'University of Cambridge',
    'I modelled how the primary motor cortex generates signals that control movement. Using MATLAB and Python, I built a recurrent neural network and tuned the connections between neurons to stabilise its activity. I then tested whether closed-loop feedback could steer the network’s output towards a target.',
    {
      label: 'Master’s project',
      title: 'Control of movements in a model of the primary motor cortex',
      modules: 'Probabilistic Machine Learning, Deep Learning and Structured Data, Computer Vision, Computational Neuroscience and Statistical Signal Analysis.',
    }],
]

function Timeline({title, entries}) {
  return <section id={title.toLowerCase()}>
    <h2>{title}</h2>
    {entries.map(([dates, role, org, summary, project]) =>
      <article key={org}>
        <small>{dates}</small>
        <div>
          <h3>{role}</h3>
          <strong>{org}</strong>
          {project && <p><strong>{project.label}</strong> — <cite>{project.title}</cite></p>}
          <p>{summary}</p>
          {project?.modules && <p><strong>Selected modules</strong> — {project.modules}</p>}
        </div>
      </article>)}
  </section>
}

function Portrait() {
  return <div className="portrait">
    <svg aria-hidden="true" viewBox="0 0 440 360" fill="none" stroke="currentColor" strokeWidth=".85">
      {Array.from({length: 30}, (_, i) =>
        <path key={i} d={`M0 ${264+i*2} C135 ${270-i*6} 210 ${490-i*9} 310 ${128+i*4} Q350 ${2+i*6} 440 ${38+i*7}`} />)}
    </svg>
    <img src="/profile.jpg" alt="Natinael rowing" />
  </div>
}

export default function App() {
  const header = useRef(null)
  const [active, setActive] = useState('about')
  useLayoutEffect(() => {
    const bar = header.current
    const sections = Array.from(document.querySelectorAll('main > [id]'))
    const updateActive = () => {
      const atBottom = window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const marker = bar.offsetHeight + (window.innerHeight - bar.offsetHeight) * 0.2
      const current = atBottom ? sections.at(-1) :
        sections.findLast(section => section.getBoundingClientRect().top <= marker)
      setActive(current?.id ?? 'about')
    }
    const updateOffset = () => {
      updateActive()
      document.documentElement.style.scrollPaddingTop = `${bar.offsetHeight}px`
    }
    updateOffset()
    const observer = new ResizeObserver(updateOffset)
    observer.observe(bar)
    sections.forEach(section => observer.observe(section))
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
      document.documentElement.style.removeProperty('scroll-padding-top')
    }
  }, [])

  const [dark, setDark] = useState(() => {
    let saved
    try { saved = localStorage.getItem('theme') } catch { /* Storage disabled */ }
    return saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  })
  function changeTheme() {
    try { localStorage.setItem('theme', dark ? 'light' : 'dark') } catch { /* Use session state */ }
    setDark(!dark)
  }
  return <div id="top" className={dark ? 'dark' : ''}>
    <header ref={header}>
      <nav>{['About','Publications','Experience','Education'].map(label =>
        <a key={label} href={'#'+label.toLowerCase()}
          aria-current={active === label.toLowerCase() ? 'location' : undefined}>{label}</a>)}</nav>
      <button onClick={changeTheme} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>{dark ? <Sun/> : <Moon/>}</button>
      <a className="cv" href="/cv.pdf">View CV <ArrowUpRight/></a>
    </header>
    <main>
      <div id="about">
        <div>
          <small>Reinforcement Learning Engineer · VSIM</small>
          <h1>Natinael Neggatu</h1>
          <p>I work at the intersection of reinforcement learning and vision-language models (VLMs) at VSIM. I use VLMs to reason about what a robot should do next and coordinate learned skills to complete long-horizon tasks.</p>
          <p>My PhD research at the University of Warwick explored how agents can learn from existing data, adapt with fewer trials and stay reliable when conditions change.</p>
          <div className="links">
            <a href="mailto:natisol@hotmail.co.uk"><Mail/>Email</a>
            <a href={profiles.scholar}><GraduationCap/>Scholar</a>
            <a href={profiles.github}><Github/>GitHub</a>
            <a href={profiles.linkedin}><Linkedin/>LinkedIn</a>
          </div>
        </div>
        <Portrait/>
      </div>
      <section id="publications">
        <h2>Selected publications</h2>
        {publications.map(({title, venue, format, abstract, links}) =>
          <article key={title}>
            <small>{venue}{format && <em>{format}</em>}</small>
            <div><h3>{title}</h3>
              <div className="authors"><b>Natinael Neggatu</b>, Jeremie Houssineau, Giovanni Montana</div>
              <details><summary>Summary</summary><p>{abstract}</p></details>
              {links.map(({href,label}) => <a key={href} href={href}>{label}<ArrowUpRight/></a>)}
            </div>
          </article>)}
      </section>
      <Timeline title="Experience" entries={experience}/>
      <Timeline title="Education" entries={education}/>
    </main>
    <footer>London, UK<a href="/cv.pdf" download><Download/>Download CV</a><a href="#top">Back to top <ArrowUp/></a></footer>
  </div>
}
