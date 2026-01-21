
import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import doctorsData from '../data/doctors.json'; 

const DoctorsList = () => {
  const { i18n} = useTranslation();
  const lang = i18n.language;
  const doctors = doctorsData.doctors;

  return (
    <section className="py-20 bg-teal-50 font-cairo">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-teal-800 mb-12 text-center">
          {lang === 'ar' ? 'الأطباء المتاحون' : 'Available Doctors'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
              <img src={doctor.photo} alt={doctor.name[lang]} className="w-24 h-24 rounded-full mx-auto mb-4" />
              <h3 className="text-xl font-bold text-teal-700 text-center">{doctor.name[lang]}</h3>
              <p className="text-sm text-gray-600 text-center">{doctor.specialty[lang]}</p>
              <p className="text-sm text-gray-500 text-center">{doctor.location[lang]}</p>
              <div className="mt-4 text-center">
                <Link
                  to={`/doctors/${doctor.id}`}
                  className="inline-block px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700 transition"
                >
                  {lang === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorsList;