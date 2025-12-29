import React from "react";
import CoatechAboutSection from "./_components/CoatechAboutSection";
import CoatechAboutMission from "./_components/CoatechAboutMission";
import CoatechAboutValues from "./_components/CoatechAboutValues";
import PagesBanner from "../../components/PagesBanner/PagesBanner";

const About = () => {
  // Custom text options for the about page banner
  const aboutBannerText = [
    {
      subtitle: "Learn About Our Company",
      title: "About Us",
      description:
        "We make everything more colorful with the latest technology.",
    },
  ];

  // Breadcrumbs for the about page
  const breadcrumbs = [
    { label: "About", href: "" }, // No href means it's the current page
  ];

  return (
    <div>
      <PagesBanner
        textOptions={aboutBannerText}
        showSideNav={false}
        showParticles={true}
        showButtons={false}
        breadcrumbs={breadcrumbs}
        rotateText={false}
        backgroundImage="/images/banner.jpg"
      />
      <CoatechAboutSection />
      <CoatechAboutMission />
      <CoatechAboutValues />
    </div>
  );
};

export default About;
