import { axiosInstance } from "./interceptor";

export const addExerciseFile = async (data) => {
  const formData = new FormData();

  formData.append("ExersiceFiles", data.ExersiceFiles);
  formData.append("CouresUserHomeWorkId", data.CouresUserHomeWorkId);

  const response = await axiosInstance.post(
    "/Session/AddExerciseFile",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};