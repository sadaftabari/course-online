import { Formik, Form, Field, ErrorMessage } from "formik";
import React, { useState, useEffect } from 'react';
import * as Yup from "yup";
import { Link, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { Eye, EyeClosed, Key, Phone } from "lucide-react";
import { PostResetPass } from "../../../../Services/PostResetPass";

const stepOneSchema = Yup.object({

    setNewPassword: Yup.string()
        .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,}$/,
            "رمز عبور باید حداقل 10 کاراکتر و شامل حروف کوچک، حروف بزرگ و اعداد باشد"
        )
        .required("رمز عبور الزامی است"),

    confirmNewPassword: Yup.string()
        .oneOf([Yup.ref('setNewPassword'), null], "رمز عبور با تکرار آن مطابقت ندارد")
        .required("تکرار رمز عبور الزامی است"),

});

export const SetNewPassword = () => {
    
    const navigate = useNavigate();
    const { code } = useParams();
    const [email, setEmail] = useState(() => localStorage.getItem("resetPasswordEmail") || "");
    console.log(234, email);
    const setLevel = useOutletContext();

    useEffect(() => {
        if (!code) {
            navigate("/forgetPassword", { replace: true });
        }
    }, [code, navigate]);
    useEffect(() => {
        setLevel(2)
    }, []);

    const handleSetNewPass = async (value, { setSubmitting, resetForm }) => {
        try {
            const { data } = await PostResetPass(value.setNewPassword, email, code);

            resetForm();
            navigate("/login");
        } catch (error) {
            console.error("خطا در ورود:", error.message);

            alert(error.message);
        } finally {
            setSubmitting(false);
        }
    };

    const [showPassOne, setShowPassOne] = useState(false)
    const [showPassTwo, setShowPassTwo] = useState(false)

    // تا زمانی که کد از URL خوانده نشده، فرم را نشان نده (در حال ریدایرکت)
    if (!code) return null;

    return (
        <div className='flex flex-col gap-8' >
            <div className="text-center">
                <h1 className='text-[#4B4B4B] text-[16px] font-bold'>  رمز جدید </h1>
                <h1 className=' text-2xl font-bold mt-1'>فراموشی رمز عبور   </h1>
            </div>
            <Formik
                initialValues={{ setNewPassword: "", confirmNewPassword: "" }}
                validationSchema={stepOneSchema}
                onSubmit={handleSetNewPass}
            >
                {({ isSubmitting }) => (
                    <Form className="flex flex-col gap-4 text-right">
                        <div>
                            <div className="relative">

                                <Field
                                    type={showPassOne ? "text" : "password"}
                                    name="setNewPassword"
                                    className="   text-right bg-[#4B4B4B14] p-2 w-full rounded-xl mt-2 pr-10  "
                                    placeholder=" رمز عبورجدید  "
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
                                name="setNewPassword"
                                component="div"
                                className="text-red-500 text-sm mt-1"
                            />

                        </div>
                        <div>
                            <div className="relative">

                                <Field
                                    type={showPassTwo ? "text" : "password"} name="confirmNewPassword"
                                    className="   text-right bg-[#4B4B4B14] p-2 w-full rounded-xl mt-2 pr-10  "
                                    placeholder=" تایید رمز عبور  "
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
                                name="confirmNewPassword"
                                component="div"
                                className="text-red-500 text-sm mt-1"
                            />

                        </div>
                        <button
                            type="submit"
                            className="bg-[#3C8B85] text-white py-2 w-full rounded-xl mt-2 h-12"
                        >
                            {isSubmitting ? "در حال تایید..." : "   تایید رمز جدید"}
                        </button>


                    </Form>)}
            </Formik>
        </div>
    )
}