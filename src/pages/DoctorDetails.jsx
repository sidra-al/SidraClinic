import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import doctorsData from '../data/doctors.json';

const DoctorDetails = () => {
  const { id } = useParams();
  const { i18n } = useTranslation();
  const lang = i18n.language;

  const doctor = doctorsData.doctors.find((doc) => doc.id === parseInt(id));

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = (e) => {
    e.preventDefault();
    const booking = {
      doctorId: doctor.id,
      doctorName: doctor.name[lang],
      date: selectedDate,
      time: selectedTime,
      name: e.target.name.value,
      phone: e.target.phone.value,
    };

    const existing = JSON.parse(localStorage.getItem('bookings') || '[]');
    localStorage.setItem('bookings', JSON.stringify([...existing, booking]));
    setConfirmed(true);
  };

  if (!doctor) {
    return (
      <div className="py-20 text-center font-cairo text-xl text-red-600">
        {lang === 'ar' ? 'الطبيب غير موجود أو تم حذف البيانات.' : 'Doctor not found or data missing.'}
      </div>
    );
  }

  return (
    <section className="py-20 bg-white font-cairo">
      <div className="max-w-5xl mx-auto px-6">
        {/* معلومات الطبيب */}
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <img
            src={doctor.photo}
            alt={doctor.name[lang]}
            className="w-40 h-40 rounded-full shadow-md"
          />
          <div>
            <h2 className="text-3xl font-bold text-teal-800 mb-2">{doctor.name[lang]}</h2>
            <p className="text-teal-600 font-semibold mb-1">{doctor.specialty[lang]}</p>
            <p className="text-gray-600 mb-2">{doctor.location[lang]}</p>
            <p className="text-gray-700 text-sm leading-relaxed">{doctor.bio[lang]}</p>
          </div>
        </div>

      
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-teal-700 mb-6">
            {lang === 'ar' ? 'المواعيد المتاحة' : 'Available Slots'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {doctor.availableSlots.map((slot, index) => (
              <div key={index} className="bg-teal-50 p-4 rounded-lg shadow">
                <h4 className="text-lg font-semibold text-teal-800 mb-2">{slot.date}</h4>
                <div className="flex flex-wrap gap-3">
                  {slot.times.map((time, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setSelectedDate(slot.date);
                        setSelectedTime(time);
                        setConfirmed(false);
                      }}
                      className={`px-4 py-2 rounded transition ${
                        selectedDate === slot.date && selectedTime === time
                          ? 'bg-teal-800 text-white'
                          : 'bg-teal-600 text-white hover:bg-teal-700'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      
        {selectedDate && selectedTime && !confirmed && (
          <div className="mt-10 bg-white p-6 rounded-xl shadow-md">
            <h4 className="text-xl font-bold text-teal-700 mb-4">
              {lang === 'ar'
                ? `تأكيد الحجز لـ ${selectedDate} الساعة ${selectedTime}`
                : `Confirm appointment for ${selectedDate} at ${selectedTime}`}
            </h4>
            <form onSubmit={handleConfirm} className="space-y-4">
              <input
                name="name"
                type="text"
                placeholder={lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                required
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <input
                name="phone"
                type="tel"
                placeholder={lang === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                required
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <button
                type="submit"
                className="bg-teal-600 text-white px-6 py-2 rounded font-semibold hover:bg-teal-700 transition"
              >
                {lang === 'ar' ? 'تأكيد الحجز' : 'Confirm Appointment'}
              </button>
            </form>
          </div>
        )}

     
        {confirmed && (
          <div className="mt-6 text-center text-green-700 font-bold text-lg">
            {lang === 'ar'
              ? `✅ تم تأكيد الحجز لـ ${selectedDate} الساعة ${selectedTime}. شكرًا لتواصلك معنا!`
              : `✅ Appointment confirmed for ${selectedDate} at ${selectedTime}. Thank you!`}
          </div>
        )}
      </div>
    </section>
  );
};

export default DoctorDetails;