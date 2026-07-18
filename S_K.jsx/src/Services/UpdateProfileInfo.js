import { axiosInstance } from "./interceptor";

export const UpdateProfileInfo = async (values) => {
  const formData = new FormData();

    formData.append("LName", values.lastName);

    formData.append("FName", values.firstName);

    formData.append("UserAbout", values.aboutMe);

    formData.append("LinkdinProfile", values.linkdinProfile);

    formData.append("TelegramLink", values.telegramLink);

    formData.append("HomeAdderess", values.address);

    formData.append("Latitude", values.latitude);

    formData.append("Longitude", values.longitude);
    formData.append("NationalCode", values.codeMeli);

  if (values.birthDay){

    formData.append("BirthDay", values.birthDay);
  }else{
    formData.append("BirthDay", "2000-01-01");
  }
    

  if (values.gender !== undefined)
    formData.append("Gender", values.gender );

  formData.append(
    "ReceiveMessageEvent",
    values.receiveMessageEvent ?? false
  );

  const { data } = await axiosInstance.put(
    "/SharePanel/UpdateProfileInfo",
    formData
  );

  return data;
};