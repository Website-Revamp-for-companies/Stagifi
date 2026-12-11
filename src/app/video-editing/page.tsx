import type { Metadata } from "next";
import ServiceTemplate from "@/components/ServiceTemplate";

export const metadata: Metadata = { title: "Video Editing - STAGIFI" };

export default function Page() {
  return (
    <ServiceTemplate
      d={{
        service: "Video Editing",
        title: (
          <>
            Video <span>Editing</span>
          </>
        ),
        intro:
          "<p>Take your content to the next level with our Video Editing services. We craft compelling, polished videos that capture attention and tell your story with clarity and creativity. Whether you need corporate videos, product demonstrations, social media content, or promotional clips, our editors bring precision and flair to every project.</p>",
        splitTitle: "Engage, Entertain, and Inspire",
        splitHtml:
          "<h5><strong>Our Process</strong></h5><ol><li><b>Consultation &amp; Planning:</b> We begin by discussing your goals, audience, and style preferences to understand your vision.</li><li><b>Footage Review &amp; Editing:</b> Our editors carefully review your raw footage, selecting the best clips to craft a cohesive and engaging story.</li><li><b>Effects, Transitions, &amp; Sound:</b> We enhance your video with smooth transitions, visual effects, music, and voiceovers that match the tone of your message.</li><li><b>Final Revisions &amp; Delivery:</b> We provide you with the final cut for review, making adjustments as needed before delivering the finished product in your preferred format.</li></ol><p><strong>Our expert editors help captivate your audience and ensure your message resonates through every frame.</strong></p>",
        splitImage: "/images/services/video-editing/vedio-editing-second-sec-995x1024.webp",
        ctaTitle: (
          <>
            Tell Your Story <span>for Through Stunning Visuals</span>
          </>
        ),
        ctaText: "Our video editing services transform your raw footage into captivating, professional content that resonates with your audience.",
      }}
    />
  );
}
