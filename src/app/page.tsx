"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Car } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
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
      brandName="Travel Point"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="Travel Point Agra"
      description="Premium local visits, airport drops, and outstation tours to Shimla, Manali, and beyond. Professional 24/7 service."
      buttons={[
        {
          text: "Book Your Ride",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/businesswoman-getting-taxi-cab_23-2149236693.jpg?_wi=1"
      imageAlt="Travel Point Luxury Service"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="About Us"
      title="Your Trusted Travel Partner"
      description="Travel Point offers seamless travel experiences across Agra, Mathura, and Delhi. From airport pickups to luxury outstation tours."
      subdescription="With over a decade of service, we ensure safety, punctuality, and comfort for every journey."
      imageSrc="http://img.b2bpic.net/free-photo/online-shopping-concept_23-2151896821.jpg?_wi=1"
      mediaAnimation="slide-up"
      icon={Car}
      imageAlt="Professional travel planning team"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Airport Transfers",
          author: "Pick & Drop",
          description: "On-time airport pickups and drops to Delhi and nearby hubs.",
          tags: [
            "Reliable",
            "24/7",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-black-mask-sitting-inside-car_1157-34246.jpg?_wi=1",
        },
        {
          id: "2",
          title: "Local Sightseeing",
          author: "Agra & Mathura",
          description: "Explore the wonders of Agra and Mathura in total comfort.",
          tags: [
            "Comfort",
            "Expert Guides",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/forest-road-trip-driver-adjusts-mirror-interior-car-view_169016-68056.jpg?_wi=1",
        },
        {
          id: "3",
          title: "Outstation Tours",
          author: "Shimla & Manali",
          description: "Dedicated tour packages to the Himalayas and sacred destinations.",
          tags: [
            "Adventure",
            "Customizable",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/man-giving-order-curbside-pickup_23-2149106417.jpg?_wi=1",
        },
      ]}
      title="Our Premium Services"
      description="We specialize in tailored travel solutions for all your needs."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Wedding Anniversaries",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-sitting-backseat-taxi_23-2149236711.jpg",
        },
        {
          id: "p2",
          name: "Himachal Tour",
          price: "₹25,000",
          imageSrc: "http://img.b2bpic.net/free-photo/light-trails-city-street-with-cityscape_1359-1023.jpg",
        },
        {
          id: "p3",
          name: "Haridwar/Rishikesh",
          price: "₹12,000",
          imageSrc: "http://img.b2bpic.net/free-photo/driver-with-opened-car-door_23-2149184241.jpg",
        },
        {
          id: "p4",
          name: "Delhi City Tour",
          price: "₹4,500",
          imageSrc: "http://img.b2bpic.net/free-photo/front-seat-car-with-seat-belt_181624-26340.jpg",
        },
        {
          id: "p5",
          name: "Airport Luxury Pickup",
          price: "₹3,500",
          imageSrc: "http://img.b2bpic.net/free-photo/tired-young-businessman-holding-eyeglasses-resting_171337-16178.jpg",
        },
        {
          id: "p6",
          name: "Agra Full Day",
          price: "₹2,500",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-car_23-2149270131.jpg",
        },
      ]}
      title="Tour Packages"
      description="Explore our curated trip packages for any occasion."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          price: "₹1,500/day",
          name: "Standard Sedan",
          buttons: [
            {
              text: "Contact",
              href: "#contact",
            },
          ],
          features: [
            "AC",
            "English Speaking Driver",
            "Free Water",
          ],
        },
        {
          id: "pro",
          price: "₹3,500/day",
          name: "Luxury SUV",
          buttons: [
            {
              text: "Contact",
              href: "#contact",
            },
          ],
          features: [
            "Extra Legroom",
            "Premium Interiors",
            "Priority Pickup",
          ],
        },
        {
          id: "vip",
          price: "Custom",
          name: "Custom Tours",
          buttons: [
            {
              text: "Contact",
              href: "#contact",
            },
          ],
          features: [
            "Itinerary Planning",
            "24/7 Support",
            "Special Requests",
          ],
        },
      ]}
      title="Transparent Pricing"
      description="Clear rates for transparent journeys."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Rahul Verma",
          date: "Jan 2025",
          title: "Great trip to Shimla",
          quote: "Excellent experience with the car rental team. Very professional.",
          tag: "5 Star",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-man-black-suit_23-2148401442.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-getting-taxi-cab_23-2149236693.jpg?_wi=2",
          imageAlt: "smiling business person portrait",
        },
        {
          id: "t2",
          name: "Sunita Devi",
          date: "Dec 2024",
          title: "Perfect Airport Drop",
          quote: "Always on time, very polite drivers.",
          tag: "5 Star",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-family-three-taking-selfie-together-before-traveling_23-2149205302.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/online-shopping-concept_23-2151896821.jpg?_wi=2",
          imageAlt: "smiling business person portrait",
        },
        {
          id: "t3",
          name: "Amit Kumar",
          date: "Nov 2024",
          title: "Smooth Agra Tour",
          quote: "Highly recommended service for Agra sightseeing.",
          tag: "5 Star",
          avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-couple-traveling_23-2148999112.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/forest-road-trip-driver-adjusts-mirror-interior-car-view_169016-68056.jpg?_wi=2",
          imageAlt: "smiling business person portrait",
        },
        {
          id: "t4",
          name: "Priya Singh",
          date: "Oct 2024",
          title: "Wonderful Anniversary",
          quote: "Special car decoration was amazing for our anniversary.",
          tag: "5 Star",
          avatarSrc: "http://img.b2bpic.net/free-photo/excited-boss-congratulating-woman-with-promotion_1262-5006.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-black-mask-sitting-inside-car_1157-34246.jpg?_wi=2",
          imageAlt: "smiling business person portrait",
        },
        {
          id: "t5",
          name: "Vikram Seth",
          date: "Sept 2024",
          title: "Reliable Outstation",
          quote: "Driver was very knowledgeable about the routes.",
          tag: "5 Star",
          avatarSrc: "http://img.b2bpic.net/free-photo/happy-female-colleagues-embracing-with-eyes-closed-while-having-coffee-break-cafe_637285-8148.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/man-giving-order-curbside-pickup_23-2149106417.jpg?_wi=2",
          imageAlt: "smiling business person portrait",
        },
      ]}
      title="Happy Travelers"
      description="Read what our clients say about our service."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Agra Tourism",
        "Delhi Travel Association",
        "Himachal Transport",
        "Taj Sightseers",
        "Global Travel Guide",
        "Delhi Cab Union",
        "Heritage Transport",
      ]}
      title="Trusted Partners"
      description="Proudly working with leading transport organizations."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you offer 24/7 service?",
          content: "Yes, our team is available 24/7 to handle all your bookings.",
        },
        {
          id: "f2",
          title: "Do you cover outstation tours?",
          content: "Absolutely, we provide dedicated outstation packages to Shimla, Manali, Haridwar, and across North India.",
        },
        {
          id: "f3",
          title: "How can I contact you?",
          content: "You can reach out to us by calling or messaging our support line at 6396699711.",
        },
        {
          id: "f4",
          title: "Is the pricing inclusive of fuel?",
          content: "Yes, our rates are transparent and include all fuel and toll costs for standard routes.",
        },
        {
          id: "f5",
          title: "Are the drivers experienced?",
          content: "Every driver is fully vetted, trained, and highly experienced in local and outstation routes.",
        },
      ]}
      sideTitle="Questions?"
      faqsAnimation="slide-up"
      sideDescription="We're here to help with all your travel queries and bookings."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Ready to plan your trip? Call us today at 6396699711 for 24/7 service."
      buttons={[
        {
          text: "Call Now: 6396699711",
          href: "tel:6396699711",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Travel Point Agra"
      copyrightText="© 2025 Travel Point Agra. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
