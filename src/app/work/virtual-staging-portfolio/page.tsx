import { Hero, Section, Bottom, WorkNav, CTA } from "@/components/Experience";
import StagingStudio from "@/components/StagingStudio";
import { rooms } from "@/lib/experience";
import { Photo } from "@/components/Experience";
export const metadata={title:"Virtual Staging Portfolio | Stagifi"};
export default function Page(){return <div className="x-page"><Hero tag="Our work / 03" title={<>See the space.<br/><em>Imagine the home.</em></>} description="Original property photos paired with existing Stagifi virtual staging examples."/><WorkNav/><StagingStudio/><Section title="Before and after."><div className="x-work-grid">{rooms.map(r=><article className="x-pair" key={r.name}><div><figure><Photo src={r.before} alt={`${r.name} before staging`}/><figcaption>Original</figcaption></figure><figure><Photo src={r.after} alt={`${r.name} after staging`}/><figcaption>Virtually staged</figcaption></figure></div><h3>{r.name}</h3></article>)}</div><div className="x-actions"><CTA href="/place-an-order/">Start your own transformation</CTA></div></Section><Bottom/></div>}
