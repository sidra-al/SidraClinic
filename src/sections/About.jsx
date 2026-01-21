import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaUserMd, FaShieldAlt, FaClock, FaSmile } from 'react-icons/fa';

const About = () => {
  const { t } = useTranslation();

  const features = [
    {
      title: t('about.experience'),
      icon: <FaUserMd className="text-teal-600 text-4xl mb-4" />,
      description: t('about.experience_desc'),
    },
    {
      title: t('about.privacy'),
      icon: <FaShieldAlt className="text-teal-600 text-4xl mb-4" />,
      description: t('about.privacy_desc'),
    },
    {
      title: t('about.scheduling'),
      icon: <FaClock className="text-teal-600 text-4xl mb-4" />,
      description: t('about.scheduling_desc'),
    },
    {
      title: t('about.comfort'),
      icon: <FaSmile className="text-teal-600 text-4xl mb-4" />,
      description: t('about.comfort_desc'),
    },
  ];

  return (
    <section className="py-20 bg-teal-50 font-cairo">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-teal-800 mb-12">{t('about.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
              {feature.icon}
              <h3 className="text-xl font-bold text-teal-700 mb-2">{feature.title}</h3>
              <p className="text-gray-700 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;