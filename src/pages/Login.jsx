import { useState } from "react";
import eyesClosed from "../assets/login/eyes-closed.png";
import eyesOpened from "../assets/login/eyes-opened.png";

const Login = () => {
  const [signUp, setSignUp] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    emailOrPhone: "",
    email: "",
    phone: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const formatPhone = (raw) => {
    const digits = raw.replace(/\D/g, "");
    let local = digits;
    if (digits.startsWith("998")) local = digits.slice(3);
    else if (digits.startsWith("0")) local = digits.slice(1);
    local = local.slice(0, 9);
    const a = local.slice(0, 2);
    const b = local.slice(2, 5);
    const c = local.slice(5, 7);
    const d = local.slice(7, 9);
    let formatted = "+998";
    if (a) formatted += ` (${a})`;
    if (b) formatted += ` ${b}`;
    if (c) formatted += `-${c}`;
    if (d) formatted += `-${d}`;
    return formatted;
  };

  const isEmail = (value) =>
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value);
  const isPhone = (value) =>
    /^\+998\s\(\d{2}\)\s\d{3}-\d{2}-\d{2}$/.test(value);
  const isNameValid = (value) => /^[A-Za-zА-Яа-яЁё\s]+$/.test(value);

  const getFieldError = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Ism Sharifingiz majburiy.";
        if (!isNameValid(value))
          return "Ism Sharif faqat harflardan iborat bo‘lishi kerak.";
        return "";
      case "email":
        if (!value) return "";
        if (!isEmail(value)) return "Email formati noto‘g‘ri.";
        return "";
      case "phone":
        if (!value.trim()) return "Telefon raqamingiz majburiy.";
        if (!isPhone(value))
          return "Telefon formati noto‘g‘ri. Masalan: +998 (95) 123-45-67";
        return "";
      case "emailOrPhone":
        if (!value.trim()) return "Email yoki telefoningiz majburiy.";
        if (!isEmail(value) && !isPhone(value))
          return "Email yoki telefon formati noto‘g‘ri.";
        return "";
      case "password":
        if (!value.trim()) return "Parol majburiy.";
        if (value.length < 6)
          return "Parol kamida 6 ta belgidan iborat bo‘lishi kerak.";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "phone" || name === "emailOrPhone") {
      if (/^[+\d]/.test(value)) newValue = formatPhone(value);
    }

    setFormData((prev) => ({ ...prev, [name]: newValue }));
    setErrors((prev) => ({ ...prev, [name]: getFieldError(name, newValue) }));
  };

  const handlePhonePaste = (e) => {
    e.preventDefault();
    const paste = (e.clipboardData || window.clipboardData).getData("text");
    const formatted = formatPhone(paste);
    setFormData((prev) => ({
      ...prev,
      phone: formatted,
      emailOrPhone: signUp ? prev.emailOrPhone : formatted,
    }));
    setErrors((prev) => ({ ...prev, phone: "", emailOrPhone: "" }));
  };

  const validateAll = () => {
    const nextErrors = {};
    if (signUp) {
      nextErrors.name = getFieldError("name", formData.name);
      nextErrors.email = getFieldError("email", formData.email);
      nextErrors.phone = getFieldError("phone", formData.phone);
      nextErrors.password = getFieldError("password", formData.password);
    } else {
      nextErrors.emailOrPhone = getFieldError(
        "emailOrPhone",
        formData.emailOrPhone
      );
      nextErrors.password = getFieldError("password", formData.password);
    }

    Object.keys(nextErrors).forEach((k) => {
      if (!nextErrors[k]) delete nextErrors[k];
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    if (signUp) {
      alert(
        `Hisob yaratildi:\nIsm: ${formData.name}\nEmail: ${
          formData.email || "—"
        }\nTelefon: ${formData.phone}`
      );
    } else {
      alert(`Kirish muvaffaqiyatli: ${formData.emailOrPhone}`);
    }
  };

  const toggleMode = () => {
    setSignUp((prev) => !prev);
    setFormData({
      name: "",
      emailOrPhone: "",
      email: "",
      phone: "",
      password: "",
    });
    setErrors({});
  };

  return (
    <div className="min-h-[90vh] w-screen left-1/2 -translate-x-1/2 relative flex items-center justify-center bg-gradient-to-br from-grayLight to-white px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
        <header className="text-center mb-6">
          <h1 className="text-2xl font-bold text-primary mb-2">
            {signUp ? "Hisob (Profil) yaratish" : "Tizimga (Profilga) kirish"}
          </h1>
          <p className="text-gray-600 text-sm">
            Uchrashuvni band qilish uchun iltimos,{" "}
            {signUp ? "hisob(Profil) yarating" : "Tizimga(Profilga) kiring"}.
          </p>
        </header>

        <form onSubmit={onSubmit} noValidate className="space-y-5">
          {signUp && (
            <>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Ism sharifingiz
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Ism Sharifingiz"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full border rounded-md px-4 py-3 focus:ring-2 focus:ring-primary text-sm outline-none ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.name && (
                  <p className="text-red-600 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email manzilingiz
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="___@gmail.com | ___@icloud.com | ___@mail.ru"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full border rounded-md px-4 py-3 focus:ring-2 focus:ring-primary text-sm outline-none ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-600 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Telefon raqam
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="+998 (__) ___-__-__"
                  value={formData.phone}
                  onChange={handleChange}
                  onPaste={handlePhonePaste}
                  className={`w-full border rounded-md px-4 py-3 focus:ring-2 focus:ring-primary text-sm outline-none ${
                    errors.phone ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-600 text-sm mt-1">{errors.phone}</p>
                )}
              </div>
            </>
          )}

          {!signUp && (
            <div>
              <label
                htmlFor="emailOrPhone"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email yoki telefon raqam
              </label>
              <input
                id="emailOrPhone"
                name="emailOrPhone"
                type="text"
                placeholder="Elektron pochta yoki +998 (__) ___-__-__"
                value={formData.emailOrPhone}
                onChange={handleChange}
                onPaste={handlePhonePaste}
                className={`w-full border rounded-md px-4 py-3 focus:ring-2 focus:ring-primary text-sm outline-none ${
                  errors.emailOrPhone ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.emailOrPhone && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.emailOrPhone}
                </p>
              )}
            </div>
          )}

          <div className="relative">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Parolingiz
            </label>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Parolingiz"
              value={formData.password}
              onChange={handleChange}
              className={`w-full border rounded-md px-4 py-3 focus:ring-2 focus:ring-primary text-sm outline-none ${
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-[34px] hover:scale-110 transition-transform"
              aria-label="Parolni ko‘rsatish / yashirish"
            >
              <img
                src={showPassword ? eyesOpened : eyesClosed}
                alt={showPassword ? "Ko‘rinayotgan parol" : "Yashirilgan parol"}
                className="w-6 h-6 object-contain"
              />
            </button>
            {errors.password && (
              <p className="text-red-600 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-secondary text-white font-semibold py-3 rounded-md shadow hover:opacity-95 transition"
          >
            {signUp ? "Hisob (Profil) yaratish" : "Tizimga (Profilga) kirish"}
          </button>
        </form>

        <div className="text-center text-sm text-gray-600 mt-6">
          {signUp ? (
            <>
              <p>Hisobingiz (Profilingiz) bormi?</p>
              <button
                type="button"
                onClick={toggleMode}
                className="text-primary font-semibold hover:underline"
              >
                Bu yerga kiring
              </button>
            </>
          ) : (
            <>
              <p>Yangi hisob (Profil) yaratmoqchimisiz?</p>
              <button
                type="button"
                onClick={toggleMode}
                className="text-primary font-semibold hover:underline"
              >
                Bu yerga bosing
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
