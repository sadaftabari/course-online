// services/createTerm.js

import { axiosInstance } from "./interceptor";


export const postCreateStatus = async (statusData) => {
  const { data } = await axiosInstance.post("/Status", statusData);
  return data;
};