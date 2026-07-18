import { axiosInstance } from "./interceptor";

const deleteCourse = async (Data) => {
  const response = await axiosInstance.delete("/Course/DeleteCourse", {
    Data
  });

  return response.data;
};

export default deleteCourse;