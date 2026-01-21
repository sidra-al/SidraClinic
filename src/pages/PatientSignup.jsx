import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const PatientSignup = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    birthdate: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert(t("signup.password_mismatch", "كلمة المرور غير متطابقة"));
      return;
    }
    console.log("Signup Data:", form);
  
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 font-cairo">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-lg">
        <h2 className="text-2xl font-bold text-teal-700 mb-2 text-center">
          {t("signup.title", "إنشاء حساب جديد للمريض")}
        </h2>
        <p className="text-center text-gray-600 mb-6">
          {t("signup.subtitle", "يرجى تعبئة البيانات التالية بدقة")}
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder={t("signup.name", "الاسم الكامل")}
            value={form.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />
          <input
            type="email"
            name="email"
            placeholder={t("signup.email", "البريد الإلكتروني")}
            value={form.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder={t("signup.phone", "رقم الهاتف")}
            value={form.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          >
            <option value="">{t("signup.gender", "اختر الجنس")}</option>
            <option value="male">{t("signup.male", "ذكر")}</option>
            <option value="female">{t("signup.female", "أنثى")}</option>
          </select>
          <input
            type="date"
            name="birthdate"
            value={form.birthdate}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />
          <input
            type="password"
            name="password"
            placeholder={t("signup.password", "كلمة المرور")}
            value={form.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder={t("signup.confirm_password", "تأكيد كلمة المرور")}
            value={form.confirmPassword}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />
          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-2 rounded hover:bg-teal-700 transition"
          >
            {t("signup.button", "إنشاء الحساب")}
          </button>
        </form>

      
        <div className="mt-6 text-center text-sm text-teal-700">
          {t("signup.have_account", "لديك حساب بالفعل؟")}{" "}
          <Link to="/login" className="font-semibold hover:underline">
            {t("signup.login_link", "تسجيل الدخول")}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PatientSignup;