import { Formik, Form, Field, ErrorMessage } from "formik";
import { useOutletContext } from "react-router-dom";
import React, { useState } from 'react';
import * as Yup from "yup";
import { Link } from "react-router-dom";
import { Mail, Phone, PhoneCall, Settings, Triangle, User } from "lucide-react";
import { PostRegisterEmail } from "../../../Services/PostRegisterEmail";


const stepOneSchema = Yup.object({
    email: Yup.string()
        .email("فرمت ایمیل معتبر نیست (مثال: name@example.com)")
        .required("ایمیل الزامی است")
});
export const CreateAccount = ({ setStep, setEmail, SetLevel }) => {
 const setLevel = useOutletContext();

    const handleSubmit = async (value, { setSubmitting, resetForm }) => {
        try {
            const { data } = await PostRegisterEmail(value.email);
            setEmail(value.email);
            setLevel(2);
            setStep(2);
            resetForm();
        } catch (error) {
            console.error("خطا در ورود:", error);
            alert(error);
        } finally {
            setSubmitting(false);
        }
    };



    return (
        <div className=' flex flex-col gap-8' >

            <div className="text-center">
                <h1 className='text-[#4B4B4B] text-[16px] font-bold'>خوش اومدی :)</h1>
                <h1 className=' text-2xl font-bold mt-1'>ایجاد حساب کاربری </h1>
            </div>
            <Formik
                initialValues={{ email: "" }}
                validationSchema={stepOneSchema}
                onSubmit={handleSubmit}
            > {({ isSubmitting }) => (
                <Form className="flex flex-col gap-4 text-right">
                    <div>
                        <div className="relative">
                            <Field
                                type="email"
                                name="email"
                                dir="rtl"
                                aria-invalid="true"
                                className="     bg-[#4B4B4B14] p-2 w-full rounded-xl mt-2 pr-10  "
                                placeholder=" ایمیل  "
                            />
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 mt-1">
                                <Mail className="w-5 h-5 text-gray-400" />
                            </div>
                        </div>
                        <ErrorMessage
                            name="email"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                        />

                    </div>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-[#3C8B85] text-white py-2 w-full rounded-xl mt-2 h-12"
                    >
                        {isSubmitting ? "در حال ارسال..." : "دریافت کد یکبار مصرف"}
                    </button>


                </Form>
            )}
            </Formik>
        </div>
    )
}
