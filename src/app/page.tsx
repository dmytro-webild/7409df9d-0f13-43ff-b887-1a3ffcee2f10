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
        {
          name: "Why Pure",          id: "#why"},
        {
          name: "Packages",          id: "#packages"},
        {
          name: "Services",          id: "#services"},
        {
          name: "Contact",          id: "#contact"},
      ]}
      brandName="PURE AUTO"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-static"}}
      title="Pure Results. Every Time."
      description="Premium Mobile Detailing — We Come To You. Non-Toxic · Professional Grade · North Shore Milwaukee."
      buttons={[
        {
          text: "View Packages",          href: "#packages"},
        {
          text: "(262) 365-1204",          href: "tel:2623651204"},
      ]}
      carouselItems={[
        { id: "h1", imageSrc: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=800&h=600&_wi=1", imageAlt: "Detailing" },
        { id: "h2", imageSrc: "https://images.unsplash.com/photo-1594870430759-46702674c538?q=80&w=800&h=600", imageAlt: "Detailing" },
        { id: "h3", imageSrc: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&h=600", imageAlt: "Detailing" },
        { id: "h4", imageSrc: "https://images.unsplash.com/photo-1632911299999-31725597792c?q=80&w=800&h=600&_wi=1", imageAlt: "Detailing" },
        { id: "h5", imageSrc: "https://images.unsplash.com/photo-1552930268-96b996160e90?q=80&w=800&h=600&_wi=1", imageAlt: "Detailing" },
        { id: "h6", imageSrc: "https://images.unsplash.com/photo-1607862704489-7b33e693b1c5?q=80&w=800&h=600&_wi=1", imageAlt: "Detailing" },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",          name: "Michael T.",          date: "2025",          title: "BMW Owner",          quote: "Absolutely incredible results. My BMW looks better than the day I bought it.",          tag: "Fox Point - BMW",          avatarSrc: "http://img.b2bpic.net/free-photo/profile-portrait-young-woman-phone-hand-laptop-near_1163-2220.jpg",          imageSrc: "https://images.unsplash.com/photo-1507136566006-7c50a6ad0b63?q=80&w=800&h=600",          imageAlt: "luxury car detailing interior studio"},
        {
          id: "2",          name: "Sarah M.",          date: "2025",          title: "Range Rover Owner",          quote: "The convenience alone is worth every penny. I'm on the 6-month plan now.",          tag: "Mequon - Range Rover",          avatarSrc: "http://img.b2bpic.net/free-photo/positive-young-businesswoman-pointing-camera_1262-5406.jpg",          imageSrc: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=800&h=600&_wi=2",          imageAlt: "car interior cleaning detailer"},
        {
          id: "3",          name: "David R.",          date: "2025",          title: "Luxury Enthusiast",          quote: "Pure Auto Detailing is on another level. Professional, thorough, and the results speak for themselves.",          tag: "River Hills - Porsche",          avatarSrc: "http://img.b2bpic.net/free-photo/young-happy-woman-talking-waitress-cafe_637285-8070.jpg",          imageSrc: "https://images.unsplash.com/photo-1632911299999-31725597792c?q=80&w=800&h=600&_wi=2",          imageAlt: "mobile car detailing van service"},
        {
          id: "4",          name: "Jane D.",          date: "2025",          title: "Corporate Client",          quote: "I love how easy it is to schedule and they always do a perfect job on our two family vehicles.",          tag: "Shorewood - SUV",          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-young-female-with-glasses_23-2148415937.jpg",          imageSrc: "https://images.unsplash.com/photo-1552930268-96b996160e90?q=80&w=800&h=600&_wi=2",          imageAlt: "eco friendly car detailing products"},
        {
          id: "5",          name: "Robert S.",          date: "2025",          title: "Car Enthusiast",          quote: "Consistently excellent service. The mobile convenience is a total game changer for my busy schedule.",          tag: "Bayside - Sedan",          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-young-female-with-glasses_23-2148415937.jpg",          imageSrc: "https://images.unsplash.com/photo-1607862704489-7b33e693b1c5?q=80&w=800&h=600&_wi=2",          imageAlt: "showroom car finish reflection"},
      ]}
      title="What Our Clients Say"
      description="Join our community of satisfied clients who choose Pure for their detailing needs."
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",          content: "A Different Kind of "},
        {
          type: "image",          src: "http://img.b2bpic.net/free-photo/focused-photo-man-blue-uniform-works-with-broken-car-making-repairings_146671-16588.jpg",          alt: "Service"},
        {
          type: "text",          content: "Detailing Experience"},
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
        {
          title: "We Come To You",          description: "No drop off. No waiting. We bring everything directly to your home or office.",          imageSrc: "http://img.b2bpic.net/free-photo/close-up-young-businessman-bike-shop_23-2149039018.jpg?_wi=1"},
        {
          title: "Non-Toxic Products",          description: "Every service uses professional grade non-toxic products safe for pets and children.",          imageSrc: "http://img.b2bpic.net/free-psd/pressure-washing-service-instagram-posts_23-2151063488.jpg?_wi=1"},
        {
          title: "Premium Results",          description: "Showroom quality results on every visit. We treat every vehicle like it's our own.",          imageSrc: "http://img.b2bpic.net/free-photo/abstract-blur-car-parking_74190-4393.jpg?_wi=1"},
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
          id: "basic",          tag: "Intro",          price: "$249",          period: "/visit",          description: "Pure Intro Deep Clean for first-time clients.",          button: {
            text: "Book Now",            href: "tel:2623651204"},
          featuresTitle: "See Full Features",          features: [
            "Full exterior hand wash",            "Interior vacuum",            "Dashboard cleaning",            "Floor mat shampoo",            "Non-toxic products",            "Complete window clean",            "Tire dressing",            "Leather protection boost",            "Console surface treatment",            "Air vent sterilization"],
        },
        {
          id: "3month",          tag: "Maintenance",          price: "$224",          period: "/mo",          description: "3-Month Membership Plan.",          button: {
            text: "Book Now",            href: "tel:2623651204"},
          featuresTitle: "See Full Features",          features: [
            "Monthly detailing visits",            "Exterior hand wash",            "Full interior deep clean",            "Hand wax at month 1",            "Priority booking slots",            "Locked in member rate",            "Air freshener treatment",            "Seasonal paint sealant",            "Wheels & rims deep clean",            "Trunk organizing service"],
        },
        {
          id: "6month",          tag: "Elite",          price: "$189",          period: "/mo",          description: "6-Month Elite Membership Plan.",          button: {
            text: "Book Now",            href: "tel:2623651204"},
          featuresTitle: "See Full Features",          features: [
            "Engine bay detail",            "Monthly detailing visits",            "Hand wax 3 times",            "Priority scheduling",            "Leather conditioning",            "Lifetime rate lock",            "Glass sealant treatment",            "Ceramic hybrid wax coating",            "Detailed door jamb cleaning",            "Full cabin ozone treatment"],
        },
      ]}
      title="Choose Your Plan"
      description="All packages billed upfront. We come to you. Non-toxic products on every service."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain"}}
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