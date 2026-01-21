import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const AdminBookings = () => {
  const { t } = useTranslation();
  const [bookings, setBookings] = useState(
    JSON.parse(localStorage.getItem('bookings') || '[]')
  );
  const [successMessage, setSuccessMessage] = useState('');

  const handleDelete = (index) => {
    const confirm = window.confirm(t('admin.actions.confirm_delete'));
    if (!confirm) return;

    const updated = [...bookings];
    updated.splice(index, 1);
    localStorage.setItem('bookings', JSON.stringify(updated));
    setBookings(updated);
    setSuccessMessage(t('admin.actions.success_delete'));
  };

  return (
    <section className="py-20 bg-gray-50 font-cairo min-h-[70vh]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-teal-800 text-center mb-6">
          {t('admin.subtitle')}
        </h2>

        {successMessage && (
          <div className="mb-4 text-green-700 font-semibold text-center">
            {successMessage}
          </div>
        )}

        {bookings.length === 0 ? (
          <div className="bg-white p-6 rounded-xl shadow text-center text-gray-500">
            <p className="text-lg">{t('admin.no_bookings')}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-300 rounded shadow text-sm bg-white">
              <thead className="bg-teal-100 text-teal-800">
                <tr>
                  <th className="p-3 text-start">{t('admin.table.name')}</th>
                  <th className="p-3 text-start">{t('admin.table.phone')}</th>
                  <th className="p-3 text-start">{t('admin.table.doctor')}</th>
                  <th className="p-3 text-start">{t('admin.table.date')}</th>
                  <th className="p-3 text-start">{t('admin.table.time')}</th>
                  <th className="p-3 text-start">{t('admin.actions.delete')}</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b, i) => (
                  <tr key={i} className="border-t hover:bg-gray-50">
                    <td className="p-3">{b.name}</td>
                    <td className="p-3">{b.phone}</td>
                    <td className="p-3">{b.doctorName}</td>
                    <td className="p-3">{b.date}</td>
                    <td className="p-3">{b.time}</td>
                    <td className="p-3">
                      <button
                        onClick={() => handleDelete(i)}
                        className="text-red-600 hover:text-red-800 font-medium"
                      >
                        {t('admin.actions.delete')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminBookings;