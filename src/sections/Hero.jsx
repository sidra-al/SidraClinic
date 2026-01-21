import React from "react";
import { useTranslation } from "react-i18next";
import heroImage from "../assets/clinic-hero.jpeg";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="relative bg-gradient-to-br from-white via-teal-50 to-teal-100 overflow-hidden min-h-screen flex items-center justify-center">
      <img
        src={heroImage}
        alt="Sidra Clinic"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-5xl font-extrabold text-teal-900 mb-6 leading-tight">
          <div>{t("hero.titleLine1")}</div>
          <div>{t("hero.titleLine2", { clinic: "Sidra Clinic" })}</div>
        </h1>
        <p className="text-xl text-gray-700 mb-8">{t("hero.subtitle")}</p>
        <button className="px-6 py-3 bg-teal-600 text-white text-lg font-semibold rounded-full shadow-lg hover:bg-teal-700 transition">
          {t("hero.button")}
        </button>
      </div>
    </section>
  );
};

export default Hero;
