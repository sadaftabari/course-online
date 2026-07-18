import { axiosInstance } from "./interceptor";

const getNewsDetail = async (id) => {
  const response = await axiosInstance.get(`/News/${id}`);
  return response.data;
};

export default getNewsDetail;