import { Formik, Form, Field, ErrorMessage } from "formik";
import { useOutletContext } from "react-router-dom";
import React, { useState } from "react";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeClosed, Key, Phone, Settings, Triangle, User } from "lucide-react";
import { PostLogin } from "../../../Services/PostLogin";
import { GetUserDetail } from "../../../Services/GetUserDetail";
const stepOneSchema = Yup.object({
  phone: Yup.string()
    .matches(/^(\+98|0)?9\d{9}$/, "فرمت شماره تلفن معتبر نیست")
    .required("شماره تلفن الزامی است"),
  password: Yup.string()
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,}$/,
      "رمز عبور باید حداقل 10 کاراکتر و شامل حروف کوچک، حروف بزرگ و اعداد باشد"
    )
    .required("رمز عبور الزامی است"),
});
export const LoginToAccountwithPhone = ({ setStep,setPhone=""}) => {
  const setLevel = useOutletContext();
  const navigate = useNavigate();
  const [showPassOne, setShowPassOne] = useState  (false)

  const handleLogin = async (value, { setSubmitting, resetForm }) => {
    try {
      const data = await PostLogin(
        value.phone,
        value.password,
        value.rememberMe
      );

       if (!data.token) {
          console.log(343);
          setLevel(2)
            resetForm();
            setPhone( value.phone);
            setStep(3)
            
            return;
        }
      localStorage.setItem("jwt", data.token);
      localStorage.setItem("userId", data.id);

      // بعد اطلاعات کاربر گرفته بشه
      const userdata = await GetUserDetail();

      console.log(88888888, userdata);

      localStorage.setItem(
        "userdata",
        JSON.stringify(userdata)
      );


      setLevel(2);
      resetForm();
      navigate("/");
    } catch (error) {
      console.error("خطا در ورود:", error.message);
      alert(error.message);
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="flex flex-col gap-8 ">
      <div className="text-center">
        <h1 className="text-[#4B4B4B] text-[16px] font-bold">خوش اومدی :)</h1>
        <h1 className=" text-2xl font-bold mt-1">ورود به حساب کاربری </h1>
      </div>

      <div className="text-right flex items-center gap-2  flex-row-reverse">
        <p className="text-gray-600">ورود با</p>
        <span className="cursor-pointer text-blue-500 hover:underline" onClick={() => setStep(1)}> ایمیل</span>
      </div>
      <Formik
        initialValues={{ phone: "", rememberMe: false, password: "" }}
        validationSchema={stepOneSchema}
        onSubmit={handleLogin}
      >
        {({ isSubmitting }) => (
          <Form className="flex flex-col gap-4 text-right">
            <div className="relative">
              <Field
                type="phone"
                name="phone"
                className="   text-right bg-[#4B4B4B14] p-2 w-full rounded-xl mt-2 pr-10  "
                placeholder=" شماره تلفن  "
              />
              <ErrorMessage
                name="phone"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 mt-1">
                <Phone className="w-5 h-5 text-gray-400" />
              </div>
            </div>
            <div className="relative">
              <Field
                type={showPassOne ? "text" : "password"}
                name="password"
                className="  text-right bg-[#4B4B4B14] p-2 w-full rounded-xl mt-2 pr-10  "
                placeholder=" رمز عبور  "
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 mt-1">
                <Key className="w-5 h-5 text-gray-400" />
              </div>
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 mt-1">
                {showPassOne ? (
                  <Eye
                    className="w-5 h-5 text-gray-400 cursor-pointer"
                    onClick={() => setShowPassOne(!showPassOne)}
                  />
                ) : (
                  <EyeClosed
                    className="w-5 h-5 text-gray-400 cursor-pointer"
                    onClick={() => setShowPassOne(!showPassOne)}
                  />
                )}
              </div>
            </div>
            <ErrorMessage
              name="password"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
            <div className="flex items-center justify-between mt-4">
              <Link
                to="/forgetpassword"
                className=" text-custom-primary px-2 hover:text-custom-Gray-800 text-blue-700 hover:underline hover:decoration-blue-500 hover:underline-offset-6"
              >
                فراموشی رمزعبور
              </Link>
              <div className="flex flex-row-reverse items-center gap-2">
                <Field
                  type="checkbox"
                  name="rememberMe"
                  className="w-4 h-4 accent-[#3C8B85] text-[#3C8B85] rounded focus:ring-[#3C8B85]"
                />
                <label htmlFor="rememberMe" className="text-sm text-gray-700">
                  مرا به خاطر بسپار
                </label>
              </div>
            </div>
            <div className="flex justify-center">
              <Link
               to="/register"
                className=" text-custom-primary px-2 hover:text-custom-Gray-800 text-blue-700 hover:underline hover:decoration-blue-500 hover:underline-offset-6"
              >
                ثبت نام
              </Link>
              <p>حساب کاربری دارید؟</p>
            </div>

            <button
              type="submit"
              className="bg-[#3C8B85] text-white py-2 w-full rounded-xl mt-2 h-12"
            >
              {isSubmitting ? "در حال ورود..." : " ورود"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};
