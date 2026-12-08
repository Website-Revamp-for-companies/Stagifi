import { Hero, Section, Photo, Bottom } from "@/components/Experience";
import InsightLibrary from "@/components/InsightLibrary";
import { pictures } from "@/lib/experience";
export const metadata={title:"PropTech Insights & Real Estate Resources | Stagifi"};
export default function Page(){return <div className="x-page"><Hero tag="Resources / insights" title={<>A sharper perspective on <em>real estate.</em></>} description="Practical guidance for property marketing, intelligent workflows and the technology shaping the real estate business."><Photo src={pictures.render} alt="Architectural interior visualization"/></Hero><Section tag="The knowledge library" title="Find something useful today."><InsightLibrary/></Section><Bottom title="Put these ideas to work."/></div>}
