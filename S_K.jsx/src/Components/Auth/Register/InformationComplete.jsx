import { Formik, Form, Field, ErrorMessage } from "formik";
import React, { useState } from 'react';
import * as Yup from "yup";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Check, Eye, EyeClosed, Key, Phone, Triangle, User } from "lucide-react";
import { PostRegisterComplete } from "../../../Services/PostRegisterComplete";
const stepOneSchema = Yup.object({
    phone: Yup.string()
        .matches(/^09\d{9}$/, "فرمت شماره تماس معتبر نیست (مثال: 09123456789)")
        .required("شماره تماس الزامی است"),
    createpassword: Yup.string()
        .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,}$/,
            "رمز عبور باید حداقل 10 کاراکتر و شامل حروف کوچک، حروف بزرگ و اعداد باشد"
        )
        .required("رمز عبور الزامی است"),

    confirmPassword: Yup.string()
        .oneOf([Yup.ref('createpassword'), null], "رمز عبور با تکرار آن مطابقت ندارد")
        .required("تکرار رمز عبور الزامی است"),
});

export const InformationComplete = ({ email }) => {
    const [showPassOne, setShowPassOne] = useState(false)
    const [showPassTwo, setShowPassTwo] = useState(false)
    const navigate = useNavigate();

    const handleInfoComplete = async (value, { setSubmitting, resetForm }) => {
        try {
            const { data } = await PostRegisterComplete(value.phone, value.createpassword, email);

            navigate("/login"),
                resetForm();
        } catch (error) {
            console.error("خطا در ورود:", error);

            alert(error.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className='relative flex flex-col gap-8' >

            <div className="text-center">
                <h1 className='text-[#4B4B4B] text-[16px] font-bold'>خوش اومدی :)</h1>
                <h1 className=' text-2xl font-bold mt-1'>ایجاد حساب کاربری </h1>
            </div>
            <Formik
                initialValues={{ phone: "", confirmPassword: "", createpassword: "" }}
                validationSchema={stepOneSchema}
                onSubmit={handleInfoComplete}
            >
                {({ isSubmitting }) => (
                    <Form className="flex flex-col gap-4 text-right">
                        <div className="relative">

                            <Field
                                type="phone"
                                name="phone"
                                className="   text-right bg-[#4B4B4B14] p-2 w-full rounded-xl mt-2 pr-10  "
                                placeholder=" شماره همراه  "
                            />
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 mt-1">
                                <Phone className="w-5 h-5 text-gray-400" />
                            </div>
                        </div>
                        <ErrorMessage
                            name="phone"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                        />

                        <div className="relative">

                            <Field
                                type={showPassOne ? "text" : "password"}
                                name="createpassword"
                                className="   text-right bg-[#4B4B4B14] p-2 w-full rounded-xl mt-2 pr-10  "
                                placeholder=" رمز عبور  "
                            />
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 mt-1">
                                <Key className="w-5 h-5 text-gray-400" />
                            </div>
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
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
                            name="createpassword"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                        />

                        <div className="relative">

                            <Field
                                type={showPassTwo ? "text" : "password"}
                                name="confirmPassword"
                                className="   text-right bg-[#4B4B4B14] p-2 w-full rounded-xl mt-2 pr-10  "
                                placeholder=" تکرار رمز عبور  "
                            />
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 mt-1">
                                <Key className="w-5 h-5 text-gray-400" />
                              
                            </div>
                              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                                    {showPassTwo ? (
                                        <Eye
                                            className="w-5 h-5 text-gray-400 cursor-pointer"
                                            onClick={() => setShowPassTwo(!showPassTwo)}
                                        />
                                    ) : (
                                        <EyeClosed
                                            className="w-5 h-5 text-gray-400 cursor-pointer"
                                            onClick={() => setShowPassTwo(!showPassTwo)}
                                        />
                                    )}
                                </div>
                        </div>
                        <ErrorMessage
                            name="confirmPassword"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                        />




                        <button
                            type="submit"
                            className="bg-[#3C8B85] text-white py-2 w-full rounded-xl mt-2 h-12"
                        >
                            {isSubmitting ? "در حال ارسال..." : "تایید"}
                        </button>


                    </Form>)}
            </Formik>
        </div>
    )
}
