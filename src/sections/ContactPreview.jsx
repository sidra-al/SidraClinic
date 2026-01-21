import React from "react";
import { useTranslation } from "react-i18next";
import clinicBuilding from "../assets/clinic-building.png"; 

const ContactPreview = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-white font-cairo">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
      
        <div>
          <h2 className="text-4xl font-extrabold text-teal-800 mb-10">
            {t("contact.title")}
          </h2>
          <form className="space-y-6">
            <div>
              <label className="block text-teal-700 font-semibold mb-2">
                {t("contact.full_name")}
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div>
              <label className="block text-teal-700 font-semibold mb-2">
                {t("contact.phone")}
              </label>
              <input
                type="tel"
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div>
              <label className="block text-teal-700 font-semibold mb-2">
                {t("contact.message")}
              </label>
              <textarea
                rows="4"
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-teal-600 text-white px-6 py-3 rounded font-semibold hover:bg-teal-700 transition"
            >
              {t("contact.submit")}
            </button>
          </form>
        </div>

       
        <div className="bg-teal-50 p-8 rounded-xl shadow-md">
          <h3 className="text-2xl font-bold text-teal-800 mb-6">
            {t("contact.location_title")}
          </h3>
          <ul className="space-y-4 text-gray-700 text-lg mb-6">
            <li>
              <strong>{t("contact.phone_label")}:</strong> 011-1234567
            </li>
            <li>
              <strong>{t("contact.whatsapp_label")}:</strong> 0934-567890
            </li>
            <li>
              <strong>{t("contact.address")}</strong>
            </li>
          </ul>
          <img
            src={clinicBuilding}
            alt="Clinic Building"
            className="w-[300px] h-auto mx-auto rounded-lg shadow"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactPreview;
