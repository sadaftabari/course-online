import { axiosInstance } from "./interceptor";

export const addScheduleSingle = async ({ currentCurseId, data }) => {
  const response = await axiosInstance.post(
    `/Schedual/AddSchedualSingle?currentCurseId=${currentCurseId}`,
    data
  );

  return response.data;
};