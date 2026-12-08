import { Hero } from "@/components/Experience";
import SupportCenter from "@/components/SupportCenter";
export const metadata={title:"Help & Support | Stagifi"};
export default function Page(){return <div className="x-page"><Hero tag="Resources / help & support" title={<>Here to help you <em>move forward.</em></>} description="Find the right support for your Stagifi products, staging orders and digital projects."><div className="x-support-art" aria-hidden><span>01 / FIND</span><span>02 / CONNECT</span><span>03 / RESOLVE</span><strong>How can<br/>we help?</strong></div></Hero><SupportCenter/></div>}
