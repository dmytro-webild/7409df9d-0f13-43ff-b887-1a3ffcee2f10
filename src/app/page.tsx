"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="large"
        background="circleGradient"
        cardStyle="solid"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        { name: "Why Pure", id: "#why" },
        { name: "Packages", id: "#packages" },
        { name: "Services", id: "#services" },
        { name: "Contact", id: "#contact" },
      ]}
      brandName="PURE AUTO"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      title="Pure Results. Every Time."
      description="Premium mobile detailing tailored for your vehicle."
      background={{ variant: "plain" }}
      className="w-full h-screen"
      containerClassName="!max-w-none !w-full !px-0"
      carouselItems={[
        { id: "1", imageSrc: "http://img.b2bpic.net/premium-photo/process-drying-car-engine-after-washing-with-water-chemical-detergent-detailing-cleaning-motor-from-dust-dirt_255847-8380.jpg?id=34352511", imageAlt: "Hero full-width image" },
        { id: "2", imageSrc: "http://img.b2bpic.net/premium-photo/process-drying-car-engine-after-washing-with-water-chemical-detergent-detailing-cleaning-motor-from-dust-dirt_255847-8380.jpg?id=34352511", imageAlt: "Hero full-width image" },
        { id: "3", imageSrc: "http://img.b2bpic.net/premium-photo/worker-wipes-steering-wheel-car-dry-cleaning-interior-washing-detailing-studio_199620-12955.jpg?id=37829428", imageAlt: "Hero full-width image" },
        { id: "4", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bi0Av8V14PAHxRZBMlOWdD0Myq/uploaded-1774959491665-hm25vjw1.jpg?_wi=4", imageAlt: "Hero full-width image" },
        { id: "5", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bi0Av8V14PAHxRZBMlOWdD0Myq/uploaded-1774959491665-hm25vjw1.jpg?_wi=5", imageAlt: "Hero full-width image" },
        { id: "6", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bi0Av8V14PAHxRZBMlOWdD0Myq/uploaded-1774959491665-hm25vjw1.jpg?_wi=6", imageAlt: "Hero full-width image" }
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1", name: "Michael T.", date: "2025", title: "BMW Owner", quote: "Absolutely incredible results. My BMW looks better than the day I bought it.", tag: "Fox Point - BMW", avatarSrc: "http://img.b2bpic.net/free-photo/profile-portrait-young-woman-phone-hand-laptop-near_1163-2220.jpg", imageSrc: "https://images.unsplash.com/photo-1507136566006-7c50a6ad0b63?q=80&w=800&h=600", imageAlt: "luxury car detailing interior studio"},
        { id: "2", name: "Sarah M.", date: "2025", title: "Range Rover Owner", quote: "The convenience alone is worth every penny. I'm on the 6-month plan now.", tag: "Mequon - Range Rover", avatarSrc: "http://img.b2bpic.net/free-photo/positive-young-businesswoman-pointing-camera_1262-5406.jpg", imageSrc: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=800&h=600&_wi=2", imageAlt: "car interior cleaning detailer"},
        { id: "3", name: "David R.", date: "2025", title: "Luxury Enthusiast", quote: "Pure Auto Detailing is on another level. Professional, thorough, and the results speak for themselves.", tag: "River Hills - Porsche", avatarSrc: "http://img.b2bpic.net/free-photo/young-happy-woman-talking-waitress-cafe_637285-8070.jpg", imageSrc: "https://images.unsplash.com/photo-1632911299999-31725597792c?q=80&w=800&h=600&_wi=2", imageAlt: "mobile car detailing van service"},
      ]}
      title="What Our Clients Say"
      description="Join our community of satisfied clients who choose Pure for their detailing needs."
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        { type: "text", content: "A Different Kind of " },
        { type: "image", src: "http://img.b2bpic.net/free-photo/focused-photo-man-blue-uniform-works-with-broken-car-making-repairings_146671-16588.jpg", alt: "Service" },
        { type: "text", content: "Detailing Experience" },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        { title: "We Come To You", description: "No drop off. No waiting. We bring everything directly to your home or office.", imageSrc: "http://img.b2bpic.net/free-photo/close-up-young-businessman-bike-shop_23-2149039018.jpg?_wi=1" },
        { title: "Non-Toxic Products", description: "Every service uses professional grade non-toxic products safe for pets and children.", imageSrc: "http://img.b2bpic.net/free-psd/pressure-washing-service-instagram-posts_23-2151063488.jpg?_wi=1" },
        { title: "Premium Results", description: "Showroom quality results on every visit. We treat every vehicle like it's our own.", imageSrc: "http://img.b2bpic.net/free-photo/abstract-blur-car-parking_74190-4393.jpg?_wi=1" },
      ]}
      title="Why Choose Pure"
      description="We built Pure Auto Detailing around one belief — your car should be detailed with products as clean as the results."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic", tag: "Intro", price: "$249", period: "/visit", description: "Pure Intro Deep Clean for first-time clients.", button: { text: "Book Now", href: "tel:2623651204" }, featuresTitle: "See Full Features", features: ["Full exterior hand wash", "Interior vacuum", "Dashboard cleaning"],
        },
        {
          id: "3month", tag: "Maintenance", price: "$224", period: "/mo", description: "3-Month Membership Plan.", button: { text: "Book Now", href: "tel:2623651204" }, featuresTitle: "See Full Features", features: ["Monthly detailing visits", "Exterior hand wash", "Full interior deep clean"],
        }
      ]}
      title="Choose Your Plan"
      description="All packages billed upfront. We come to you. Non-toxic products on every service."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{ variant: "plain" }}
      tag="Book Now"
      title="Ready for a Pure Clean?"
      description="Call us at (262) 365-1204 to book now, or use the form below. We'll get back to you within the hour."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="PURE AUTO DETAILING"
      copyrightText="© 2026 Pure Auto Detailing. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
