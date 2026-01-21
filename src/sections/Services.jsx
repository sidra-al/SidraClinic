import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaStethoscope, FaFlask, FaHeartbeat, FaBaby } from 'react-icons/fa';

const Services = () => {
  const { t } = useTranslation();

  const services = [
    {
      title: t('services.consult'),
      icon: <FaStethoscope className="text-teal-600 text-4xl mb-4" />,
      description: t('services.consult_desc'),
    },
    {
      title: t('services.lab'),
      icon: <FaFlask className="text-teal-600 text-4xl mb-4" />,
      description: t('services.lab_desc'),
    },
    {
      title: t('services.chronic'),
      icon: <FaHeartbeat className="text-teal-600 text-4xl mb-4" />,
      description: t('services.chronic_desc'),
    },
    {
      title: t('services.women'),
      icon: <FaBaby className="text-teal-600 text-4xl mb-4" />,
      description: t('services.women_desc'),
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-teal-800 mb-12">{t('services.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-teal-50 p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300"
            >
              {service.icon}
              <h3 className="text-xl font-bold text-teal-700 mb-2">{service.title}</h3>
              <p className="text-gray-700 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;