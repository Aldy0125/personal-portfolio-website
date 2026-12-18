import {Cpu, Network, CodeXml, BookOpenText, FileText, GraduationCap, BriefcaseBusiness, Award, Users, MapPin} from 'lucide-react'
import { Navigation, CopyAddress } from '@/components/navigation'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { Projects } from '@/components/projects'
import {profile, articles} from '@/lib/profile'

function Socials(){
  return <div className="socials">
    <a href={profile.git} aria-label="GitHub" title="GitHub"><GithubIcon/></a>
    <a href={profile.linkedin} aria-label="LinkedIn" title="LinkedIn"><LinkedinIcon/></a>
    <a href={profile.medium} aria-label="Medium" title="Medium"><i className="medium"><i/><i/><i/></i></a>
  </div>
}

function Portrait(){
  return <div className="portrait">
    <div className="orbit outer"/><div className="orbit inner"/>
    <div className="orb"/>
    <div className="crop"><img src={profile.photo} width="433" height="577" alt="Aldy Putra Manurung in his Institut Teknologi Del blazer" fetchPriority="high"/></div>
    <div aria-hidden="true" className="tech t1"><Network/></div>
    <div aria-hidden="true" className="tech t2"><CodeXml/></div>
    <div aria-hidden="true" className="tech t3"><Cpu/></div>
    <i className="sat s1"/><i className="sat s2"/><i className="sat s3"/>
  </div>
}

const experience=[
  {icon:BriefcaseBusiness,title:'Backend AI Engineering Intern',place:'FlyRank AI',caption:'Completed internship',text:'I built APIs for authentication and usage metering, integrated PostgreSQL, and worked on AI workflows that record each decision for later review.'},
  {icon:GraduationCap,title:'Electrical Engineering',place:'Institut Teknologi Del',caption:'2024 – present',text:'I specialize in computer networks. In the lab, I configure routers using MikroTik and Cisco Packet Tracer and study how routing changes affect packet delivery.'},
  {icon:Users,title:'Robotics & IoT Presenter',place:'HME IT Del',caption:'Campus activities',text:'I helped run robotics workshops and demonstrated connected devices to students, teachers, and visitors at Del Tech exhibitions.'},
  {icon:Award,title:'IBM SkillsBuild',place:'Course certificates',caption:'2026',text:'I completed introductory coursework on large language models and a hands-on lab on troubleshooting code with IBM Bob.'},
]
export default function Home(){
  return <>
    <a className="skip" href="#projects">Skip to projects</a>
    <Navigation/>
    <main>
      <section id="home" className="hero">
        <div className="wrap intro">
          <div className="introcopy">
            <div className="availability"><i/>Open to internships</div>
            <h1>Aldy Putra<br/>Manurung<span>.</span></h1>
            <p>Electrical Engineering student at <strong>Institut Teknologi Del</strong> specializing in computer networks. I build tools for network automation, AI backends, and IoT.</p>
            <div className="actions">
              <a className="button primary" href="#projects">View projects</a>
              <a className="button secondary" href={profile.cv} download><FileText/>Download CV</a>
            </div>
            <div className="socialrow"><Socials/><span className="loc"><MapPin/>North Sumatra, Indonesia</span></div>
          </div>
          <Portrait/>
        </div>
      </section>
      <Projects/>
      <section id="experience" className="band">
        <div className="wrap split">
          <h2>Experience<br/> &amp; education</h2>
          <div className="rows">
            {experience.map(({icon:Icon,title,place,caption,text})=><article key={title}>
              <Icon className="rowicon"/>
              <div><h3>{title}</h3><div className="meta">{place} <span>·</span> {caption}</div>
              <p>{text}</p></div>
            </article>)}
          </div>
        </div>
      </section>
      <section id="writing" className="wrap split block">
        <div><h2>Writing</h2><a className="textlink" href={profile.medium}>All articles on Medium</a></div>
        <div className="rows essays">
          {articles.map(([iso,date,title,slug])=><a key={slug} href={profile.medium+'/'+slug}>
            <div><time dateTime={iso}>{date}</time><h3 lang="id">{title}</h3></div><BookOpenText/></a>)}
        </div>
      </section>
    </main>
    <footer id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p>Interested in working together? I’m open to internships and engineering collaborations.</p>
        <div className="email"><a id="mail-link" href={'mailto:'+profile.email}>{profile.email}</a><CopyAddress/></div>
        <div className="footline"><span>© {new Date().getFullYear()} {profile.name}</span><Socials/></div>
      </div>
    </footer>
  </>
}
