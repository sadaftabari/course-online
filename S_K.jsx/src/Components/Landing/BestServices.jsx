import React from "react";
import { useTranslation } from "react-i18next";

const BestServices = () => {
  const { t } = useTranslation();
  return (
    <section className="hidden md:block w-full mt-16 px-4 overflow-hidden  transition-colors duration-300">

      <div className="flex flex-col items-center gap-4">

        <div className="flex items-center gap-2 flex-wrap justify-center">

          <img className="w-2" src="/Polygon2.png" alt="" />
          <img className="w-4" src="/Polygon2.png" alt="" />

          <span className="text-[#4B4B4B] dark:text-gray-300 font-bold text-sm sm:text-base text-center">
            {t("landing.sections.servicesTitle")}
          </span>

          <img className="w-2" src="/Polygon1.png" alt="" />
          <img className="w-4" src="/Polygon1.png" alt="" />

        </div>

        <h2 className="font-bold text-[22px] lg:text-[28px] text-center text-black dark:text-white">
          {t("landing.sections.servicesHeading")}
        </h2>

      </div>

      <div className="mt-20 flex flex-col lg:flex-row items-center justify-between xl:gap-20 mb-30">

        <div className="flex justify-center">
          <img
            src="/left.png"
            alt=""
            className="w-full h-auto object-contain"
          />
        </div>

        <div className="relative flex justify-center">

          <img
            src="/Squre10.png"
            alt=""
            className="absolute -bottom-10 -right-8 z-0 w-24 lg:w-28 xl:w-32 aspect-square opacity-90 dark:opacity-60"
          />

          <div
            className="relative z-10 w-100 md:w-120 lg:w-125 xl:w-135
              h-80 md:h-95 lg:h-100 xl:h-107.5
              rounded-4xl overflow-hidden bg-cover bg-center"
            style={{
              backgroundImage: "url('/Rectangle.png')",
            }}
          >

            <div className="absolute inset-0 bg-black/20 dark:bg-black/50" />

            <div className="absolute bottom-20 left-0 right-0 text-center font-bold text-[18px] md:text-[20px] xl:text-[24px] text-white px-4 leading-10">
              {t("landing.sections.servicesBanner")}
            </div>

            <div className="absolute bottom-6 left-0 right-0 flex gap-3 justify-center items-center">

              <div className="w-2 h-2 rounded-full bg-white/50"></div>
              <div className="w-3 h-3 rounded-full bg-white"></div>
              <div className="w-2 h-2 rounded-full bg-white/50"></div>
              <div className="w-2 h-2 rounded-full bg-white/50"></div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default BestServices;