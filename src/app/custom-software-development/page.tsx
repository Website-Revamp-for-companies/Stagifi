import type { Metadata } from "next";
import ServiceTemplate from "@/components/ServiceTemplate";

export const metadata: Metadata = { title: "Custom Software Development - STAGIFI" };

export default function Page() {
  return (
    <ServiceTemplate
      d={{
        service: "Custom Software Development",
        title: (
          <>
            Custom Software <span>Development</span>
          </>
        ),
        intro:
          "<p>Our Custom Software Development service delivers scalable, user-friendly solutions tailored to your unique needs. Whether you need a web application, mobile app, or enterprise-level system, we build software that streamlines your processes and drives results.</p>",
        splitTitle: "Tailored Solutions for Your Business",
        splitHtml:
          "<h5><strong>Our Process</strong></h5><ol><li><b>Consultation &amp; Requirements Gathering:</b> We begin by understanding your business goals and the specific challenges you want to address with custom software.</li><li><b>Planning &amp; Prototyping:</b> Our team creates a detailed project plan and wireframes/prototypes to map out the software’s functionality.</li><li><b>Development:</b> We use agile development methodologies to build your software, incorporating regular feedback cycles to ensure everything meets your expectations.</li><li><b>Testing &amp; QA:</b> Rigorous testing is conducted to ensure the software is stable, secure, and performs optimally under various conditions.</li><li><b>Deployment &amp; Support:</b> After final approval, we launch your software and provide ongoing support and updates to keep it running smoothly.</li></ol><p><strong>From concept to completion, we partner with you to deliver solutions that enhance your business operations and deliver real value.</strong></p>",
        splitImage: "/images/services/custom-software-development/soft-dev-info.webp",
        ctaTitle: (
          <>
            Custom Software Built <span>for Your Success</span>
          </>
        ),
        ctaText: "Streamline your operations and scale your business with tailored software solutions",
      }}
    />
  );
}
