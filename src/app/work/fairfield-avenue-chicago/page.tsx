import CaseStory from "@/components/CaseStory";
import { cases } from "@/lib/experience";
export const metadata={title:cases[1].name+" Case Study | Stagifi"};
export default function Page(){return <CaseStory index={1}/>}
