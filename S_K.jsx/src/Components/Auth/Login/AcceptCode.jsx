import { Formik, Form, Field, ErrorMessage } from "formik";
import { useNavigate, useOutletContext } from "react-router-dom";

import React, { useState, useEffect } from 'react';
import * as Yup from "yup";
import { Link } from "react-router-dom";
import { ChevronLeft, Code, Phone } from "lucide-react";
import { PostRegisterVerifyCode } from "../../../Services/PostRegisterVerifyCode";
import { loginTelegram } from "../../../Services/loginTelegram";
import { GetUserDetail } from "../../../Services/GetUserDetail";

const stepOneSchema = Yup.object({
    ConfirmCode: Yup.string()
        .matches(/^\d{6}$/, "کد تایید باید دقیقاً 6 رقم عدد باشد")
        .required("کد تایید را وارد نمایید"),
});

export const AcceptCode = ({ setStep, email = "", phone = "" }) => {
    const setLevel = useOutletContext();
    const [timer, setTimer] = useState(60);
    const [canResend, setCanResend] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(interval);
        } else {
            setCanResend(true);
        }
    }, [timer]);


    const handleSendCode = async (value, { setSubmitting, resetForm }) => {
        try {
            console.log("value", value);


            const identifier = phone || email;

            const data = await loginTelegram(
                value.ConfirmCode,
                identifier
            );

            console.log("datadatadatadata", data);

            localStorage.setItem("jwt", data.token);
            localStorage.setItem("userId", data.id);

            const userdata = await GetUserDetail();

            console.log(88888888, userdata);

            localStorage.setItem("userdata", JSON.stringify(userdata));

            resetForm();
            setLevel(2);
            navigate("/");
        } catch (error) {
            console.error("خطا در ورود:", error);
            setTimer(60);
            setCanResend(false);
            alert(error);
        } finally {
            setSubmitting(false);
        }
    };
    
    const handleResetTimer = () => {
        if (!canResend) return;

        console.log('ارسال مجدد کد تایید...');

        setTimer(60);
        setCanResend(false);
      
    };


    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className='flex flex-col gap-8'>

            <div className="text-center">
                <h1 className='text-[#4B4B4B] text-[16px] font-bold'>خوش اومدی :)</h1>
                <h1 className='text-2xl font-bold mt-1'>  کد تایید</h1>
            </div>

            <Formik
                initialValues={{ ConfirmCode: "" }}
                validationSchema={stepOneSchema}
                onSubmit={handleSendCode}
            >
                {({ isSubmitting }) => (
                    <Form className="flex flex-col gap-4 text-right">
                        <div>
                            <div className="relative">
                                <Field
                                    type="text"
                                    name="ConfirmCode"
                                    className="  text-right bg-[#4B4B4B14] p-2 w-full rounded-xl mt-2 pr-10"
                                    placeholder="کد تایید"
                                    maxLength={6}
                                />
                                <Code className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 mt-1" />
                            </div>
                            <ErrorMessage
                                name="ConfirmCode"
                                component="div"
                                className="text-red-500 text-sm mt-1"
                            />
                        </div>
   <div className="flex justify-between items-center mt-4">
                            {!canResend ? (
                                <span className="text-[#3C8B85]">
                                    ارسال مجدد کد: {formatTime(timer)}
                                </span>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleResetTimer}
                                    className="text-[#3C8B85] font-semibold"
                                >
                                    ارسال مجدد کد
                                </button>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="bg-[#3C8B85] text-white py-2 w-full rounded-xl mt-2 h-12"
                        >
                            {isSubmitting ? "در حال ارسال..." : "   تایید"}
                        </button>

                     

                        
                    </Form>)}
            </Formik>
        </div>
    );
};