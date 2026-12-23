import React from 'react';
import HeroSection from './components/home/HeroSection';
import FeaturedDestinations from './components/home/FeaturedDestinations';
import PopularPackages from './components/home/PopularPackages';
import HowItWorks from './components/home/HowItWorks';
import AITravelPlannerTeaser from './components/home/AITravelPlannerTeaser';
import FaqSection from './components/home/FaqSection';
import PartnersSection from './components/home/PartnersSection';

const page = () => {
  return (
    <div>
    <HeroSection></HeroSection>
    <FeaturedDestinations></FeaturedDestinations>
    <PopularPackages></PopularPackages>
    <HowItWorks></HowItWorks>
    <AITravelPlannerTeaser></AITravelPlannerTeaser>
    <FaqSection></FaqSection>
    <PartnersSection></PartnersSection>
    </div>
  );
};

export default page;
