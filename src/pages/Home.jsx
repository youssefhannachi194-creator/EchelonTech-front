import React from 'react'
import HeroSection from '../components/sections/HeroSection'
import FeatureSection from '../components/sections/FeatureSections'

const home = () => {
  return (
    <div>
      <HeroSection />
      <div className="h-32"></div>
      <FeatureSection />
    </div>
  );
}

export default home;