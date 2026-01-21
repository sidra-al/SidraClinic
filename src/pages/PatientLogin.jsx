import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const PatientLogin = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", form);
   
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 font-cairo">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-teal-700 mb-2 text-center">
          {t("login.title", "تسجيل الدخول للمريض")}
        </h2>
        <p className="text-center text-gray-600 mb-6">
          {t("login.subtitle", "يرجى إدخال بياناتك للمتابعة وحجز المواعيد")}
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder={t("login.email", "البريد الإلكتروني")}
            value={form.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />
          <input
            type="password"
            name="password"
            placeholder={t("login.password", "كلمة المرور")}
            value={form.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          />
          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-2 rounded hover:bg-teal-700 transition"
          >
            {t("login.button", "دخول")}
          </button>
        </form>

        {/* روابط إضافية */}
        <div className="mt-6 text-center space-y-2 text-sm text-teal-700">
          <Link to="/forgot-password" className="hover:underline">
            {t("login.forgot", "هل نسيت كلمة المرور؟")}
          </Link>
          <div>
            {t("login.no_account", "ليس لديك حساب؟")}{" "}
            <Link to="/signup" className="font-semibold hover:underline">
              {t("login.create", "إنشاء حساب جديد")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PatientLogin;