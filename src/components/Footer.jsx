import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-teal-900 text-white py-10 font-cairo">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
     
        <div>
          <h3 className="text-2xl font-bold mb-4">{t('footer.clinic')}</h3>
          <p className="text-sm">{t('footer.rights')}</p>
        </div>

       
        <div>
          <h4 className="text-xl font-semibold mb-4">{t('footer.quick_links')}</h4>
          <ul className="space-y-2 text-sm">
            <li>{t('nav.home')}</li>
            <li>{t('nav.booking')}</li>
            <li>{t('nav.contact')}</li>
          </ul>
        </div>

     
        <div>
          <h4 className="text-xl font-semibold mb-4">{t('footer.follow_us')}</h4>
          <ul className="space-y-2 text-sm">
            <li><strong>{t('footer.phone')}:</strong> 011-1234567</li>
            <li><strong>{t('footer.whatsapp')}:</strong> 0934-567890</li>
            <li className="flex gap-4 mt-2 text-xl">
              <FaFacebook className="hover:text-teal-300 cursor-pointer" />
              <FaInstagram className="hover:text-teal-300 cursor-pointer" />
              <FaWhatsapp className="hover:text-teal-300 cursor-pointer" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;