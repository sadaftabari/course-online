import React from 'react'
import { Formik, Form, Field, ErrorMessage } from "formik";
import { toast } from 'react-toastify';
import { UpdateProfileInfo } from '../../Services/UpdateProfileInfo';
import { GetUserDetail } from '../../Services/GetUserDetail';
import * as Yup from "yup";

const schemaValidation = Yup.object().shape({
  telegramLink: Yup.string()
    .nullable()
    .notRequired()
    .url("لطفا یک لینک معتبر وارد کنید"),

  linkdinProfile: Yup.string()
    .nullable()
    .notRequired()
    .url("لطفا یک لینک معتبر وارد کنید"),
});
export const DashboardProfileLinks = ({ userData,setUserData }) => {
const inputClass =
  "w-full h-12 px-3 rounded-xl border border-[#E5E5E5] dark:border-gray-700 bg-[#F8F8F8] dark:bg-[#2A2A2A] text-black dark:text-white text-sm text-right";

const errorClass =
  "text-red-500 text-sm mt-1 text-right";
    const handleSetLinks = async (values) => {
        console.log("userData2", userData);

        

        try {
            const data = await UpdateProfileInfo({
                lastName: userData?.lName || "",
                firstName: userData?.fName || "",
                aboutMe: userData?.userAbout || "",
                linkdinProfile: userData?.linkdinProfile || "",
                telegramLink: userData?.telegramLink || "",
                address: userData?.homeAdderess || "",
                codeMeli: userData?.nationalCode || "",
                birthDay: userData?.birthDay || "2000-01-01",
                gender: userData?.gender ? "male" : "female",
                receiveMessageEvent: userData?.receiveMessageEvent ?? false,
                latitude: userData.latitude|| "",
                longitude: userData.longitude|| "",
                linkdinProfile: values.linkdinProfile|| "",
                telegramLink: values.telegramLink|| "",
            });
            const userdata = await GetUserDetail();

            console.log(88888888, userdata);

            setUserData(userdata);

            console.log("Profile updated:", data);

            toast.success("اطلاعات با موفقیت ذخیره شد");
        } catch (error) {
            console.log(error);

            toast.error(error.message || "خطا در ذخیره اطلاعات");
        }
    };




    return (
        <div>


            <Formik

                enableReinitialize
                validationSchema={schemaValidation}
                initialValues={{

                    telegramLink: userData?.telegramLink || "",
                    linkdinProfile: userData?.linkdinProfile || "",
                    codeMeli: userData?.codeMeli || "",
                }}
                onSubmit={handleSetLinks}
            >
                    {({ isSubmitting }) => (
              <Form className="flex flex-col gap-4">

  <div className="flex flex-col gap-4">

    <div>
      <Field
        name="telegramLink"
        placeholder="لینک تلگرام"
        className={inputClass}
      />

      <ErrorMessage
        name="telegramLink"
        component="p"
        className={errorClass}
      />
    </div>

    <div>
      <Field
        name="linkdinProfile"
        placeholder="لینک لینکدین"
        className={inputClass}
      />

      <ErrorMessage
        name="linkdinProfile"
        component="p"
        className={errorClass}
      />
    </div>

  </div>

  <button
    type="submit"
    disabled={isSubmitting}
    className="bg-[#9B0EE1] hover:bg-[#8700cc] text-white py-3 px-6 rounded-xl md:w-1/5 transition-colors disabled:opacity-70"
  >
    {isSubmitting
      ? "در حال ذخیره..."
      : "اعمال تغییرات"}
  </button>

</Form>
                    )}
            </Formik>
        </div>
    )
}
