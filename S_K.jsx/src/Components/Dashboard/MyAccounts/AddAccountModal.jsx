// AddAccountModal.jsx
import React, { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useAddMyAccount } from "../../../Hooks/useAddMyAccount";

const validationSchema = Yup.object({
  phoneOrGmail: Yup.string()
    .required("شماره موبایل یا ایمیل الزامی است")
    .test(
      "phone-or-email",
      "شماره موبایل یا ایمیل معتبر نیست",
      (value) =>
        !value ||
        /^09\d{9}$/.test(value) ||
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ),
  password: Yup.string()
    .required("رمز عبور الزامی است")
    .min(1, "رمز عبور نمی‌تواند خالی باشد"),
  rememberMe: Yup.boolean(),
});

const initialValues = {
  phoneOrGmail: "",
  password: "",
  rememberMe: true,
};

const AddAccountModal = ({ isOpen, onClose, onSuccess }) => {
  const [showPassword, setShowPassword] = useState(false);
  const { mutate:addAccount, loading, error } = useAddMyAccount();

  if (!isOpen) return null;

  const handleSubmit =  (values, { resetForm }) => {

    console.log("values",values);
    
    
    addAccount(values, {
  onSuccess: () => {
    resetForm();
    onClose();
  },
});
    
  };

  const handleClose = (resetForm) => {
    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end md:items-center justify-center">
      <div
        dir="rtl"
        className="bg-white dark:bg-[#1A1A1A] w-full md:w-[420px] rounded-t-[32px] md:rounded-3xl p-5"
      >
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ resetForm, isSubmitting }) => (
            <Form className="space-y-4">
              <div className="flex justify-between items-center mb-6">
                <button
                  type="button"
                  onClick={() => handleClose(resetForm)}
                  className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
                >
                  <X size={22} />
                </button>

                <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                  افزودن حساب جدید
                </h3>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  شماره موبایل یا ایمیل
                </label>
                <Field
                  type="text"
                  name="phoneOrGmail"
                  placeholder="09xxxxxxxxx یا example@gmail.com"
                  className="w-full h-12 rounded-xl border border-gray-200 dark:border-gray-700 bg-[#F5F5F5] dark:bg-[#2A2A2A] text-gray-900 dark:text-white px-4 outline-none focus:border-[#3E8D88] focus:ring-1 focus:ring-[#3E8D88]"
                />
                <ErrorMessage
                  name="phoneOrGmail"
                  component="p"
                  className="text-xs text-red-500 mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  رمز عبور
                </label>
                <div className="relative">
                  <Field
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="w-full h-12 rounded-xl border border-gray-200 dark:border-gray-700 bg-[#F5F5F5] dark:bg-[#2A2A2A] text-gray-900 dark:text-white px-4 pl-10 outline-none focus:border-[#3E8D88] focus:ring-1 focus:ring-[#3E8D88]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <ErrorMessage
                  name="password"
                  component="p"
                  className="text-xs text-red-500 mt-1"
                />
              </div>

              <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer select-none">
                <Field
                  type="checkbox"
                  name="rememberMe"
                  className="w-4 h-4 rounded border-gray-300 text-[#3E8D88] focus:ring-[#3E8D88]"
                />
                مرا به خاطر بسپار
              </label>

              {/* {error && <p className="text-sm text-red-500">{error}</p>} */}

              <button
                type="submit"
                disabled={loading || isSubmitting}
                className="w-full h-12 rounded-xl bg-[#B620FF] hover:bg-[#9B0EE1] text-white font-bold transition-colors disabled:opacity-60"
              >
                {loading ? "در حال افزودن..." : "افزودن حساب"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AddAccountModal;