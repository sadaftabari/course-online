import React, { useState } from "react";
import { editSecurity } from "../../Services/editSecurity";

const Enter = ({ userData, setUserData }) => {
    console.log("userDatauserData", userData);

    const [twoStepEnabled, setTwoStepEnabled] = useState(
        userData?.twoStepAuth === true
    );

    // ** مراحل: idle | need-telegram | enter-email
    const [step, setStep] = useState("idle");

    const [phoneOrGmail, setPhoneOrGmail] = useState(
        userData?.recoveryEmail || userData?.email || ""
    );
    const telegram = userData?.telegramLink || "";

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    const getTelegramUsername = (val) => {
        return val
            .trim()
            .replace("https://t.me/", "")
            .replace("http://t.me/", "")
            .replace("https://telegram.me/", "")
            .replace("@", "");
    };

    const handleEnableClick = () => {
        setErrorMsg("");
        setSuccessMsg("");

        const username = getTelegramUsername(telegram);

        if (!username) {
            setStep("need-telegram");
            return;
        }

        setStep("enter-email");
    };

    const handleSendCode = async (e) => {
        e.preventDefault();

        if (!phoneOrGmail) {
            setErrorMsg("لطفاً ایمیل را وارد کنید");
            return;
        }

        try {
            setLoading(true);
            setErrorMsg("");

            const data = {
                twoStepAuth: true,
                recoveryEmail: phoneOrGmail,
                telegramUsername: getTelegramUsername(telegram),
                baseUrl: window.location.origin,
            };

            await editSecurity(data);

            setTwoStepEnabled(true);
            setStep("idle");
            setSuccessMsg("ورود دو مرحله‌ای با موفقیت فعال شد");

            const updatedUserData = {
                ...userData,
                twoStepAuth: true,
                recoveryEmail: phoneOrGmail,
                email: phoneOrGmail,
            };

            if (setUserData) {
                setUserData(updatedUserData);
            }

            localStorage.setItem(
                "userdata",
                JSON.stringify(updatedUserData)
            );
        } catch (error) {
            console.error(error);
            setErrorMsg("خطا در فعال‌سازی. لطفاً دوباره تلاش کنید");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-center mb-6">
                    ورود دو مرحله‌ای
                </h2>

                <div className="space-y-5">

                    {/* ===== حالت ۱: از قبل فعال است ===== */}
                    {twoStepEnabled && (
                        <div className="text-center">
                            <p className="text-green-600 font-medium mb-4">
                                ✅ ورود دو مرحله‌ای برای حساب شما فعال است
                            </p>
                            <button
                                type="button"
                                disabled
                                className="w-full bg-gray-300 text-gray-500 py-3 rounded-lg cursor-not-allowed"
                            >
                                فعال است
                            </button>
                        </div>
                    )}

                    {/* ===== حالت ۲: idle ===== */}
                    {!twoStepEnabled && step === "idle" && (
                        <button
                            onClick={handleEnableClick}
                            type="button"
                            className="w-full bg-green-600 text-white py-3 rounded-lg"
                        >
                            فعال‌سازی ورود دو مرحله‌ای
                        </button>
                    )}

                    {/* ===== حالت ۳: تلگرام ثبت نشده ===== */}
                    {!twoStepEnabled && step === "need-telegram" && (
                        <div className="text-center">
                            <p className="text-red-600 mb-4">
                                ابتدا از بخش لینک‌ها، تلگرم خود را وارد کنید
                            </p>
                            <button
                                type="button"
                                onClick={() => setStep("idle")}
                                className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg"
                            >
                                بازگشت
                            </button>
                        </div>
                    )}

                    {/* ===== حالت ۴: وارد کردن ایمیل ===== */}
                    {!twoStepEnabled && step === "enter-email" && (
                        <div className="space-y-4">

                            {/* ===== راهنمای اتصال به ربات تلگرام ===== */}
                            <div className="text-center border border-gray-200 rounded-lg p-4 bg-gray-50">
                                <p className="text-sm text-gray-600 mb-3">
                                    ابتدا با تلگرام خود در این ربات عضو شوید و مجدد امتحان کنید
                                </p>

                                <a href="https://t.me/ReactRHBot"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block w-full bg-blue-500 text-white py-3 rounded-lg text-center hover:bg-blue-600 transition"
                                >
                                    ورود به ربات تلگرام
                                </a>
                            </div>

                            <form onSubmit={handleSendCode} className="space-y-4">
                                <div>
                                    <label className="block text-sm mb-2">
                                        ایمیل
                                    </label>
                                    <input
                                        type="email"
                                        value={phoneOrGmail}
                                        onChange={(e) =>
                                            setPhoneOrGmail(e.target.value)
                                        }
                                        className="w-full rounded-lg border px-4 py-3"
                                        placeholder="example@gmail.com"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-green-600 text-white py-3 rounded-lg disabled:opacity-60"
                                >
                                    {loading ? "در حال ارسال..." : "تایید و فعال‌سازی"}
                                </button>
                            </form>
                        </div>
                    )}

                    {/* ===== پیام‌های خطا / موفقیت ===== */}
                    {errorMsg && (
                        <p className="text-red-500 text-sm text-center">
                            {errorMsg}
                        </p>
                    )}
                    {successMsg && (
                        <p className="text-green-600 text-sm text-center">
                            {successMsg}
                        </p>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Enter;