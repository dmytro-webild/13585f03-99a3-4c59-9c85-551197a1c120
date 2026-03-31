"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="mediumSizeLargeTitles"
        background="grid"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Indio Electrical Pro"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Professional Electrical Solutions in Indio"
      description="Reliable residential, commercial, and industrial electrical services. Expert troubleshooting, installation, and maintenance."
      buttons={[
        {
          text: "Call Now (209) 243-3832",
          href: "tel:2092433832",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/male-electrician-works-switchboard-with-electrical-connecting-cable_169016-53065.jpg?_wi=1"
      imageAlt="Professional electrician services"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Your Trusted Local Experts"
      description="Providing top-tier electrical expertise in Indio, CA. From complex industrial projects to routine residential maintenance, we prioritize efficiency and safety using the latest industry tools."
      metrics={[
        {
          value: "5.0",
          title: "Customer Rating",
        },
        {
          value: "24/7",
          title: "Service Mindset",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/electrician-wiring-panel-electrical-installation-work-cable-connection_169016-68356.jpg?_wi=1"
      imageAlt="Expert electrician team"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySix
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Installations",
          description: "High-quality electrical wiring and appliance installations for homes and offices.",
          buttonIcon: "Zap",
          imageSrc: "http://img.b2bpic.net/free-photo/male-electrician-works-switchboard-with-electrical-connecting-cable_169016-53065.jpg?_wi=2",
          imageAlt: "professional electrician working on wires",
        },
        {
          title: "Troubleshooting",
          description: "Efficient diagnosis and repair of electrical issues using modern diagnostic tools.",
          buttonIcon: "Shield",
          imageSrc: "http://img.b2bpic.net/free-photo/electrician-wiring-panel-electrical-installation-work-cable-connection_169016-68356.jpg?_wi=2",
          imageAlt: "experienced electrician expert residential",
        },
        {
          title: "Maintenance",
          description: "Scheduled maintenance programs to ensure long-term system efficiency and safety.",
          buttonIcon: "Award",
          imageSrc: "http://img.b2bpic.net/free-photo/manager-auto-repair-shop-talking-cell-phone-office_637285-9312.jpg?_wi=1",
          imageAlt: "electrician tools background industrial",
        },
      ]}
      title="Our Electrical Services"
      description="Comprehensive electrical solutions tailored to your unique requirements."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Local Resident",
          handle: "@indio_client",
          testimonial: "Excellent service and very thorough work. Highly recommended.",
          imageSrc: "http://img.b2bpic.net/free-photo/male-electrician-works-switchboard-with-electrical-connecting-cable_169016-53065.jpg?_wi=3",
          imageAlt: "professional electrician working on wires",
        },
        {
          id: "2",
          name: "Commercial Owner",
          handle: "@local_business",
          testimonial: "Fast response time and solved our electrical issues immediately. Very professional.",
          imageSrc: "http://img.b2bpic.net/free-photo/electrician-wiring-panel-electrical-installation-work-cable-connection_169016-68356.jpg?_wi=3",
          imageAlt: "experienced electrician expert residential",
        },
        {
          id: "3",
          name: "Industrial Client",
          handle: "@factory_mgr",
          testimonial: "The expertise demonstrated was top notch. Definitely our go-to electrician now.",
          imageSrc: "http://img.b2bpic.net/free-photo/manager-auto-repair-shop-talking-cell-phone-office_637285-9312.jpg?_wi=2",
          imageAlt: "electrician tools background industrial",
        },
        {
          id: "4",
          name: "Home Owner",
          handle: "@happy_homeowner",
          testimonial: "Efficient, modern tools, and great communication. A 5-star experience.",
          imageSrc: "http://img.b2bpic.net/free-photo/male-electrician-works-switchboard-with-electrical-connecting-cable_169016-53065.jpg?_wi=4",
          imageAlt: "professional electrician working on wires",
        },
        {
          id: "5",
          name: "Retail Shop Owner",
          handle: "@local_shop",
          testimonial: "Great attention to detail and very clean on-site work. Will definitely hire again.",
          imageSrc: "http://img.b2bpic.net/free-photo/electrician-wiring-panel-electrical-installation-work-cable-connection_169016-68356.jpg?_wi=4",
          imageAlt: "experienced electrician expert residential",
        },
      ]}
      title="Client Feedback"
      description="Consistently providing perfect service to our valued clients."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get a Quote"
      description="Ready to discuss your project? Contact us for professional electrical services."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your message here...",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/manager-auto-repair-shop-talking-cell-phone-office_637285-9312.jpg?_wi=3"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      columns={[
        {
          title: "About",
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Electrician Repairs",
              href: "#services",
            },
          ],
        },
        {
          title: "Location",
          items: [
            {
              label: "81147 Indio Blvd, Indio, CA",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Indio Electrical Pro. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
