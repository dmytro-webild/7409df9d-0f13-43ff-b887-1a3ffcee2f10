"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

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
      button={{ text: "Book Now", href: "tel:2623651204" }}
      brandName="PURE AUTO DETAILING"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      title="Pure Results. Every Time."
      description="Premium mobile detailing tailored for your vehicle."
      background={{ variant: "plain" }}
      className="w-full h-screen"
      containerClassName="!max-w-none !w-full !px-0"
      buttons={[{ text: "See Packages", href: "#pricing" }, { text: "Book Now", href: "tel:2623651204" }]}
      buttonClassName="py-4 px-8 text-lg font-bold"
      carouselItems={[
        { id: "1", imageSrc: "http://img.b2bpic.net/premium-photo/luxury-car-detailing-services_1426-15771.jpg?id=51510914&_wi=1", imageAlt: "Hero full-width image" },
        { id: "2", imageSrc: "http://img.b2bpic.net/premium-photo/luxury-car-detailing-services_1426-15771.jpg?id=51510914&_wi=2", imageAlt: "Hero full-width image" },
        { id: "3", imageSrc: "http://img.b2bpic.net/premium-photo/worker-wipes-steering-wheel-car-dry-cleaning-interior-washing-detailing-studio_199620-12955.jpg?id=37829428", imageAlt: "Hero full-width image" },
        { id: "4", imageSrc: "http://img.b2bpic.net/car-interior-cleaning-car-detailing_281858-5458.jpg?id=413392357", imageAlt: "Hero full-width image" },
        { id: "5", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bi0Av8V14PAHxRZBMlOWdD0Myq/uploaded-1774959491665-hm25vjw1.jpg?_wi=5", imageAlt: "Hero full-width image" },
        { id: "6", imageSrc: "http://img.b2bpic.net/premium-photo/professional-process-detailing-car_310913-13.jpg?id=9930921", imageAlt: "Hero full-width image" }
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      title="What Our Clients Say"
      description="Join our community of satisfied clients who choose Pure for their detailing needs."
      textboxLayout="default"
      useInvertedBackground={false}
      containerClassName="!max-w-[1200px]"
      textBoxButtonClassName="py-4 px-8 text-lg font-bold"
      testimonials={[
        { id: "1", title: "Exceptional quality", quote: "Pure Auto detailing is unmatched. Professional, fast, and the non-toxic approach is a huge plus.", name: "Michael T.", role: "Fox Point" },
        { id: "2", title: "True professionals", quote: "They made my older car look brand new again. The attention to detail is remarkable.", name: "Sarah J.", role: "Whitefish Bay" },
        { id: "3", title: "Convenient and thorough", quote: "The fact they come to my office is a game changer. Super efficient and high quality work.", name: "David K.", role: "Bayside" },
        { id: "4", title: "Highly recommended", quote: "My car has never looked cleaner. You can tell they really care about the products they use.", name: "Elena M.", role: "Shorewood" }
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      cardButtonClassName="py-4 px-8 text-lg font-bold"
      textBoxButtonClassName="py-4 px-8 text-lg font-bold"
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
      textBoxButtonClassName="py-4 px-8 text-lg font-bold"
      planButtonClassName="py-4 px-8 text-lg font-bold"
      plans={[
        {
          id: "basic", tag: "Intro", price: "$249", period: "/visit", description: "Pure Intro Deep Clean for first-time clients.", button: { text: "Book Now", href: "tel:2623651204" }, featuresTitle: "See Full Features", features: ["Full exterior hand wash & dry", "foam cannon pre-soak", "tire & rim cleaning + shine", "tire dressing", "door jambs cleaned", "windows exterior streak free", "trim dressing", "clay bar paint decontamination", "full interior vacuum", "floor mats deep cleaned", "dashboard cleaned & dressed", "console & cup holders detailed", "door panels & pockets cleaned", "interior windows streak free", "vents cleaned", "carpet extraction & shampoo", "leather deep clean & conditioning", "seat stain extraction", "odor elimination", "non-toxic products", "first time clients only", "we come to you"],
        },
        {
          id: "3month", tag: "Membership", price: "$224", period: "/mo", description: "3-Month Membership Plan.", button: { text: "Book Now", href: "tel:2623651204" }, featuresTitle: "See Full Features", features: ["One detail/mo for 3 months", "full exterior hand wash & dry", "foam cannon pre-soak", "tire & rim cleaning + shine", "tire dressing", "door jambs cleaned", "windows exterior streak free", "trim dressing", "full interior vacuum", "floor mats cleaned", "dashboard cleaned & dressed", "console & cup holders detailed", "door panels & pockets cleaned", "interior windows streak free", "vents cleaned", "odor elimination", "complimentary hand wax at month 1", "monthly scheduled appointments", "priority booking", "locked in rate", "save $165", "we come to you"],
        },
        {
          id: "6month", tag: "Elite", price: "$189", period: "/mo", description: "6-Month Elite Membership Plan.", button: { text: "Book Now", href: "tel:2623651204" }, featuresTitle: "See Full Features", features: ["One detail/mo for 6 months", "full exterior hand wash & dry", "foam cannon pre-soak", "tire & rim cleaning + shine", "tire dressing", "door jambs cleaned", "windows exterior streak free", "trim dressing", "full interior vacuum", "floor mats cleaned", "dashboard cleaned & dressed", "console & cup holders detailed", "door panels & pockets cleaned", "interior windows streak free", "vents cleaned", "odor elimination", "free engine bay detail at month 1", "free hand wax at months 1, 3 & 5", "VIP priority scheduling", "locked in rate", "$249 intro credit", "monthly scheduled appointments", "we come to you", "total value $2,024, you pay $1,134, you save $890"],
        }
      ]}
      title="Choose Your Plan"
      description="All plans billed monthly. We come to you. Non-toxic products on every service."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{ variant: "plain" }}
      buttonClassName="py-4 px-8 text-lg font-bold"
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