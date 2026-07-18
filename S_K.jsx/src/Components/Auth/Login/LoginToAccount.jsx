import { Formik, Form, Field, ErrorMessage } from "formik";
import { useOutletContext } from "react-router-dom";
import React, { useRef, useState } from "react";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeClosed, Key, Phone } from "lucide-react";
import { Turnstile } from "@marsidev/react-turnstile";

import { useQueryClient } from "@tanstack/react-query";
import { PostLogin } from "../../../Services/PostLogin";
import { GetUserDetail } from "../../../Services/GetUserDetail";
import { toast } from "react-toastify";


const stepOneSchema = Yup.object({
  email: Yup.string()
    .email("فرمت ایمیل معتبر نیست (مثال: name@example.com)")
    .required("ایمیل الزامی است"),

  password: Yup.string()
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,}$/,
      "رمز عبور باید حداقل 10 کاراکتر و شامل حروف کوچک، حروف بزرگ و اعداد باشد"
    )
    .required("رمز عبور الزامی است"),
});


export const LoginToAccount = ({ setStep, setEmail }) => {

  const setLevel = useOutletContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [showPassOne, setShowPassOne] = useState(false);

  const [captchaToken, setCaptchaToken] = useState("");

  const captchaRef = useRef(null);



  const handleLogin = async (value, { setSubmitting, resetForm }) => {

    try {

      // بررسی کپچا
      if (!captchaToken) {
        toast.error("لطفا کپچا را تایید کنید");
        return;
      }


      const data = await PostLogin(
        value.email,
        value.password,
        value.rememberMe
      );


      console.log("dataaaa", data);



      if (!data.token) {

        setLevel(2);

        resetForm();

        setEmail(value.email);

        setStep(3);

        return;
      }



      localStorage.setItem("jwt", data.token);

      localStorage.setItem("userId", data.id);



      const userdata = await GetUserDetail();

      queryClient.setQueryData(["userDetail"], userdata);

      localStorage.setItem(
        "userdata",
        JSON.stringify(userdata)
      );



      resetForm();

      captchaRef.current?.reset();

      setCaptchaToken("");

      setLevel(2);

      navigate("/");


    } catch (error) {

      console.error("خطا در ورود:", error.message);

      alert(error.message);

    } finally {

      setSubmitting(false);

    }
  };



  return (

    <div className="flex flex-col gap-8">


      <div className="text-center">

        <h1 className="text-[#4B4B4B] text-[16px] font-bold">
          خوش اومدی :)
        </h1>

        <h1 className="text-2xl font-bold mt-1">
          ورود به حساب کاربری
        </h1>

      </div>



      <div className="text-right flex items-center gap-2 flex-row-reverse">

        <p className="text-gray-600">
          ورود با
        </p>

        <span
          className="cursor-pointer text-blue-500 hover:underline"
          onClick={() => setStep(2)}
        >
          شماره تلفن
        </span>

      </div>





      <Formik
        initialValues={{
          email: "",
          rememberMe: false,
          password: ""
        }}

        validationSchema={stepOneSchema}

        onSubmit={handleLogin}
      >

        {({ isSubmitting }) => (

          <Form
            autoComplete="off"
            className="flex flex-col gap-4 text-right"
          >


            <div className="relative">

              <Field
                type="email"
                name="email"
                autoComplete="off"
                className="text-right bg-[#4B4B4B14] p-2 w-full rounded-xl mt-2 pr-10"
                placeholder="ایمیل"
              />


              <Phone
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

            </div>


            <ErrorMessage
              name="email"
              component="div"
              className="text-red-500 text-sm"
            />





            <div className="relative">

              <Field

                type={
                  showPassOne
                    ? "text"
                    : "password"
                }

                name="password"

                className="text-right bg-[#4B4B4B14] p-2 w-full rounded-xl mt-2 pr-10"

                placeholder="رمز عبور"

              />



              <Key
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />



              {
                showPassOne ?

                <Eye
                  onClick={() =>
                    setShowPassOne(false)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400"
                />

                :

                <EyeClosed
                  onClick={() =>
                    setShowPassOne(true)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400"
                />

              }


            </div>



            <ErrorMessage
              name="password"
              component="div"
              className="text-red-500 text-sm"
            />




            {/* Cloudflare Turnstile */}

            <div className="flex justify-center mt-3">

              <Turnstile

                ref={captchaRef}

                siteKey={
                  import.meta.env.VITE_TURNSTILE_SITE_KEY
                }

                onSuccess={(token)=>{

                  setCaptchaToken(token);

                }}

                onExpire={()=>{

                  setCaptchaToken("");

                }}

              />

            </div>





            <div className="flex items-center justify-between mt-4">


              <Link
                to="/forgetpassword"
                className="text-blue-700 hover:underline"
              >
                فراموشی رمزعبور
              </Link>



              <div className="flex flex-row-reverse items-center gap-2">


                <Field
                  type="checkbox"
                  name="rememberMe"
                  className="w-4 h-4"
                />

                <label className="text-sm">
                  مرا به خاطر بسپار
                </label>


              </div>


            </div>




            <div className="flex justify-center">

              <Link
                to="/register"
                className="text-blue-700 hover:underline"
              >
                ثبت نام
              </Link>

              <p>
                حساب کاربری دارید؟
              </p>

            </div>





            <button

              disabled={isSubmitting}

              type="submit"

              className="bg-[#3C8B85] text-white py-2 w-full rounded-xl h-12"

            >

              {
                isSubmitting
                  ? "در حال ورود..."
                  : "ورود"
              }

            </button>


          </Form>

        )}

      </Formik>


    </div>

  );
};