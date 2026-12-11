import Link from "next/link";
import { Hero, Section, Photo, Bottom, WorkNav } from "@/components/Experience";
import { cases } from "@/lib/experience";
import ClientStoryFeature from "@/components/ClientStoryFeature";
export const metadata={title:"Real Estate Case Studies | Stagifi"};
export default function Page(){return <div className="x-page"><Hero tag="Our work / 02" title={<>Real properties.<br/><em>New perspectives.</em></>} description="Explore three Chicago property presentation projects from the original Stagifi website."/><WorkNav/><Section title="Client growth story."><ClientStoryFeature/></Section><Section title="Stories behind the transformations."><div className="x-case-grid">{cases.map((c,i)=><article className="x-case" key={c.href}><Photo src={c.image} alt={`${c.name} property exterior`}/><div><p className="x-kicker">Case 0{i+1} / Chicago</p><h3>{c.name}</h3><p className="x-address">{c.address}</p><p>{c.description}</p><Link className="x-button" href={c.href}>View case study <span>↗</span></Link></div></article>)}</div></Section><Bottom/></div>}
