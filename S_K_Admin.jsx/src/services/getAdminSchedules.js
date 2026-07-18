import { axiosInstance } from "./interceptor";

export const getAdminSchedules = async ({ startDate, endDate }) => {
  const response = await axiosInstance.get(
    "/Schedual/GetAdminScheduals",
    {
      params: {
        startDate,
        endDate
      }
    }
  );

  return response.data;
};