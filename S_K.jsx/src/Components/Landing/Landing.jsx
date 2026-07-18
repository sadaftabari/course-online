import React from "react";
import { LandingHeader } from "./LandingHeader";
import BetterCourses from "./BetterCourses";
import BestTeachers from "./BestTeachers";
import BestServices from "./BestServices";
import HotNews from "./HotNews";

const Landing = () => {
  return (
    <div className="">
      <LandingHeader />
      <BetterCourses />
      <BestTeachers />
      <BestServices />
      <HotNews />
    </div>
  );
};

export default Landing;
