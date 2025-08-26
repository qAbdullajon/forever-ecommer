import React from "react";
import Hero from "../components/Hero";
import LatestCollection from "../components/LatestCollection";
import BastSeller from "../components/BastSeller";
import OurPolicy from "../components/OurPolicy";
import NewsletterBox from "../components/NewsletterBox";

const Home = () => {
  return (
    <div>
      <Hero />
      <LatestCollection />
      <BastSeller />
      <OurPolicy />
      <NewsletterBox />
    </div>
  );
};

export default Home;
