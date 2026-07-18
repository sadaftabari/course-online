import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { GetUserDetail } from "../../Services/GetUserDetail";
import { toast } from "react-toastify";
import { UpdateProfileInfo } from "../../Services/UpdateProfileInfo";
import * as Yup from "yup";
import DatePicker from "react-multi-date-picker";
import { useQueryClient } from "@tanstack/react-query";
const formatBirthDay = (value) => {
    if (!value) return "";
    const formatted = value.replace(/-/g, "/");
    return formatted.length === 10 ? formatted : formatted.slice(0, 10);
};

const normalizeBirthDayForApi = (value) => {
    if (!value) return "2000-01-01";
    return value.replace(/\//g, "-");
};





export const DashboardProfileInfo = ({ userData, setUserData }) => {
    const queryClient = useQueryClient();
    // const [userData, setUserData] = useState({})
    // const userId = localStorage.getItem("userId");

    const handleSubmit = async (values) => {
        console.log("values.gender", values.gender);

        try {
            const data = await UpdateProfileInfo({
                lastName: values?.lastName || "",
                firstName: values?.firstName || "",
                aboutMe: values?.aboutMe || "",
                codeMeli: values?.codeMeli || "",
                telegramLink: values?.telegramLink || "",
                address: values?.address || "",
                birthDay: normalizeBirthDayForApi(values?.birthDay),
                gender: values.gender,
                linkdinProfile: userData.linkdinProfile || "",
                telegramLink: userData.telegramLink || "",
                receiveMessageEvent: userData?.receiveMessageEvent ?? false,
                latitude: userData.latitude || "",
                longitude: userData.longitude || "",
            });
            const userdata = await GetUserDetail();

            console.log(88888888, userdata);

            setUserData(userdata);
            queryClient.setQueryData(["userDetail"], userdata);
              
            console.log("Profile updated:", data);

            toast.success("اطلاعات با موفقیت ذخیره شد");
        } catch (error) {
            console.log(error);

            toast.error(error.message || "خطا در ذخیره اطلاعات");
        }
    };
const inputClass =
  "w-full rounded-xl p-3 text-right bg-[#4B4B4B14] dark:bg-[#2A2A2A] text-black dark:text-white border border-transparent dark:border-gray-700";

const errorClass =
  "text-red-500 dark:text-red-400 text-sm mt-1";

const textareaClass =
  `${inputClass} resize-none`;

   return (
  <div className="bg-white dark:bg-[#1A1A1A] rounded-3xl p-4 md:p-6">
    <Formik
      enableReinitialize
      initialValues={{
        lastName: userData?.lName || "",
        firstName: userData?.fName || "",
        aboutMe: userData?.userAbout || "",
        phone: userData?.phoneNumber || "",
        codeMeli: userData?.nationalCode || "",
        birthDay: formatBirthDay(userData?.birthDay) || "",
        Email: userData?.email || "",
        address: userData?.homeAdderess || "",
        gender: userData?.gender ? "true" : "false",
      }}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className="flex flex-col gap-4">

          <div className="flex flex-col md:flex-row gap-4">
            <div className="md:w-1/2">
              <Field
                name="lastName"
                placeholder="نام خانوادگی"
                className={inputClass}
              />
              <ErrorMessage
                name="lastName"
                component="p"
                className={errorClass}
              />
            </div>

            <div className="md:w-1/2">
              <Field
                name="firstName"
                placeholder="نام"
                className={inputClass}
              />
              <ErrorMessage
                name="firstName"
                component="p"
                className={errorClass}
              />
            </div>
          </div>

          <div>
            <Field
              as="textarea"
              name="aboutMe"
              placeholder="درباره من"
              className={`${textareaClass} min-h-[120px]`}
            />
            <ErrorMessage
              name="aboutMe"
              component="p"
              className={errorClass}
            />
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="md:w-1/2">
              <Field
                name="codeMeli"
                placeholder="کد ملی"
                className={inputClass}
              />
              <ErrorMessage
                name="codeMeli"
                component="p"
                className={errorClass}
              />
            </div>

            <div className="md:w-1/2">
              <Field
                name="phone"
                disabled
                title="از اینجا نمی‌توانید شماره تماس را تغییر دهید"
                placeholder="شماره همراه"
                className={`${inputClass} cursor-not-allowed opacity-70`}
              />
              <ErrorMessage
                name="phone"
                component="p"
                className={errorClass}
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="md:w-1/2 rounded-xl p-3 bg-[#4B4B4B14] dark:bg-[#2A2A2A] dark:border dark:border-gray-700 flex flex-row-reverse items-center justify-between">
              <div className="text-sm text-gray-600 dark:text-gray-300">
                جنسیت
              </div>

              <div className="flex items-center gap-3 text-black dark:text-white">
                <label className="flex items-center gap-1">
                  <Field type="radio" name="gender" value="true" />
                  <span>مرد</span>
                </label>

                <label className="flex items-center gap-1">
                  <Field type="radio" name="gender" value="false" />
                  <span>زن</span>
                </label>
              </div>
            </div>

            <div className="md:w-1/2">
              <Field name="birthDay">
                {({ field, form }) => (
                  <input
                    value={field.value || ""}
                    placeholder="YYYY/MM/DD"
                    className="w-full h-12 px-3 rounded-xl border border-[#E5E5E5] dark:border-gray-700 bg-[#F8F8F8] dark:bg-[#2A2A2A] text-black dark:text-white text-sm text-right"
                    onChange={(e) => {
                      let v = e.target.value.replace(/[^\d]/g, "");

                      if (v.length > 4)
                        v = v.slice(0, 4) + "/" + v.slice(4);

                      if (v.length > 7)
                        v = v.slice(0, 7) + "/" + v.slice(7, 9);

                      form.setFieldValue(
                        "birthDay",
                        v.slice(0, 10)
                      );
                    }}
                  />
                )}
              </Field>

              <ErrorMessage
                name="birthDay"
                component="p"
                className={`${errorClass} text-right`}
              />
            </div>
          </div>

          <div>
            <Field
              name="Email"
              placeholder="ایمیل"
              className={inputClass}
            />
            <ErrorMessage
              name="Email"
              component="p"
              className={errorClass}
            />
          </div>

          <div>
            <Field
              as="textarea"
              name="address"
              placeholder="آدرس سکونت"
              className={`${textareaClass} min-h-[120px]`}
            />
            <ErrorMessage
              name="address"
              component="p"
              className={errorClass}
            />
          </div>

          <button
            type="submit"
            className="bg-[#9B0EE1] hover:bg-[#8700cc] text-white py-3 px-6 rounded-xl md:w-1/5 transition-colors"
          >
            {isSubmitting
              ? "در حال ذخیره..."
              : "اعمال تغییرات"}
          </button>

        </Form>
      )}
    </Formik>
  </div>
);
};