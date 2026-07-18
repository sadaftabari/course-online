import { axiosInstance } from "./interceptor";

async function GetMyCourses({
  PageNumber,
  RowsOfPage,
  SortingCol,
  SortType,
  Query
}) {
  try {
    const params = {
      PageNumber,
      RowsOfPage,
      SortingCol: SortingCol ?? "DESC",
      SortType: SortType ?? "LastUpdate",
      Query: Query ?? "",
    };

    if (Query !== undefined && Query !== "") {
      params.Query = Query;
    }

    const { data } = await axiosInstance.get(
      `/SharePanel/GetMyCourses`,
      {
        params,
      }
    );

    return data;
  } catch (error) {
    console.error("Error fetching course:", error);

    if (error.response) {
      throw new Error(
        error.response.data.message || "خطا در دریافت دوره"
      );
    }

    throw new Error("خطا در ارتباط با سرور");
  }
}

export { GetMyCourses };