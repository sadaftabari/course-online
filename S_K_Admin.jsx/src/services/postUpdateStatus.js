// services/createTerm.js

import { axiosInstance } from "./interceptor";


export const postUpdateStatus = async (statusData) => {
  const { data } = await axiosInstance.put("/Status", statusData);
  return data;
};