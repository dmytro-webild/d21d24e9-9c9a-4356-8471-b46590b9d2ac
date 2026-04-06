"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Code, Database, Headphones } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="small"
        sizing="mediumLargeSizeLargeTitles"
        background="circleGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Alliance Optimal"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "gradient-bars",
      }}
      title="Local Expertise, Global Pricing, Zero Compromise"
      description="Alliance Optimal delivers enterprise-grade AI-powered development from Las Vegas—custom ERP, CRM, automation, and intelligent customer service built to your business."
      testimonials={[
        {
          name: "John Doe",
          handle: "@operations",
          testimonial: "The best local development experience we've had.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-business-woman-looking-up-copy-space_1262-3088.jpg?_wi=1",
        },
        {
          name: "Jane Smith",
          handle: "@finance",
          testimonial: "Significantly reduced our billing overhead.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/elder-business-woman-working-smartphone-laptop_23-2148661238.jpg?_wi=1",
        },
        {
          name: "Robert Brown",
          handle: "@techlead",
          testimonial: "Incredible turnaround on our custom CRM implementation.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-time-machine_23-2151599426.jpg?_wi=1",
        },
        {
          name: "Alice Green",
          handle: "@director",
          testimonial: "Their AI agents have transformed our support desk efficiency.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/executive-business-woman-office_1303-16020.jpg?_wi=1",
        },
        {
          name: "Charlie White",
          handle: "@founder",
          testimonial: "Transparent pricing and consistent delivery. Highly recommended.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-lawyer-woman_23-2148138128.jpg",
        },
      ]}
      buttons={[
        {
          text: "Book Your Free Consultation",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/green-business-meeting-working-room-office-building-with-bookshelf_105762-1790.jpg?_wi=1"
      imageAlt="AI software development dashboard"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiling-business-woman-looking-up-copy-space_1262-3088.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/elder-business-woman-working-smartphone-laptop_23-2148661238.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/futuristic-time-machine_23-2151599426.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/executive-business-woman-office_1303-16020.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-lawyer-woman_23-2148138128.jpg",
          alt: "Client 5",
        },
      ]}
      avatarText="Trusted by 50+ midmarket leaders"
      marqueeItems={[
        {
          type: "text",
          text: "ERP Integration",
        },
        {
          type: "text",
          text: "Custom AI Development",
        },
        {
          type: "text",
          text: "Workflow Automation",
        },
        {
          type: "text",
          text: "Cloud Infrastructure",
        },
        {
          type: "text",
          text: "Strategy Consulting",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Why Choose Alliance Optimal?"
      description={[
        "We offer custom AI-driven development for midmarket firms (50–500 employees).",
        "Unlike offshore vendors, we provide local accountability, transparent pricing, and cultural alignment.",
        "Our hybrid model combines technical depth with operational responsiveness.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Database,
          title: "Custom ERP/CRM",
          description: "Tailored software that aligns with your specific operations.",
        },
        {
          icon: Code,
          title: "AI Automation",
          description: "Streamline complex workflows and reduce billing cycles.",
        },
        {
          icon: Headphones,
          title: "Intelligent Support",
          description: "Automated customer tools that feel human-like and effective.",
        },
      ]}
      title="Enterprice-Grade Solutions"
      description="We build systems specifically engineered for midmarket growth, performance, and scalability."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          title: "Automation Pilot",
          price: "$15k",
          period: "fixed",
          features: [
            "Workflow audit",
            "Tool implementation",
            "Basic AI training",
          ],
          button: {
            text: "Get Started",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/green-business-meeting-working-room-office-building-with-bookshelf_105762-1790.jpg?_wi=2",
          imageAlt: "software dashboard interface",
        },
        {
          id: "p2",
          title: "ERP Modernization",
          price: "Custom",
          period: "quote",
          features: [
            "Full lifecycle dev",
            "AI-powered CRM",
            "24/7 Support",
          ],
          button: {
            text: "Request Quote",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/graphic-designer-photographer-collaborate-modern-studio_482257-126778.jpg",
          imageAlt: "professional team collaboration meeting",
        },
      ]}
      title="Transparent ROI-Driven Pricing"
      description="Custom solutions should not be black boxes. We prioritize value and clear cost structures."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          date: "Jan 2024",
          title: "Operations Director",
          quote: "Finally, development expertise that understands the midmarket.",
          tag: "ERP",
          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-business-woman-looking-up-copy-space_1262-3088.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-using-her-digital-tablet-with-businesspeople-blurred-background_1098-649.jpg?_wi=1",
          imageAlt: "business handshake close up",
        },
        {
          id: "2",
          name: "Michael Chen",
          date: "Feb 2024",
          title: "Finance Lead",
          quote: "Their automation tools saved us countless hours on billing.",
          tag: "Finance",
          avatarSrc: "http://img.b2bpic.net/free-photo/elder-business-woman-working-smartphone-laptop_23-2148661238.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-business-woman-looking-up-copy-space_1262-3088.jpg?_wi=2",
          imageAlt: "portrait midmarket business leader",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          date: "Mar 2024",
          title: "C-Suite",
          quote: "Local accountability made all the difference in deployment.",
          tag: "Leadership",
          avatarSrc: "http://img.b2bpic.net/free-photo/futuristic-time-machine_23-2151599426.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/elder-business-woman-working-smartphone-laptop_23-2148661238.jpg?_wi=2",
          imageAlt: "portrait midmarket finance lead",
        },
        {
          id: "4",
          name: "David Kim",
          date: "Apr 2024",
          title: "Operations Manager",
          quote: "Reliable, high-quality code. Exactly what we needed.",
          tag: "Ops",
          avatarSrc: "http://img.b2bpic.net/free-photo/executive-business-woman-office_1303-16020.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-time-machine_23-2151599426.jpg?_wi=2",
          imageAlt: "portrait midmarket c-suite executive",
        },
        {
          id: "5",
          name: "Jessica Lee",
          date: "May 2024",
          title: "Operations Director",
          quote: "Responsive and technically elite service.",
          tag: "Tech",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-lawyer-woman_23-2148138128.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/executive-business-woman-office_1303-16020.jpg?_wi=2",
          imageAlt: "professional operations director",
        },
      ]}
      title="What Our Clients Say"
      description="Evidence-based results for midmarket B2B leaders."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get Your Free Consultation"
      description="Ready to optimize your operations? Book a discovery call today."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
        },
      ]}
      textarea={{
        name: "msg",
        placeholder: "Tell us about your project",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/businesswoman-using-her-digital-tablet-with-businesspeople-blurred-background_1098-649.jpg?_wi=2"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Alliance Optimal"
      copyrightText="© 2025 Alliance Optimal, Las Vegas"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
