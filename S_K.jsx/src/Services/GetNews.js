import { axiosInstance } from "./interceptor";

async function GetNews({
  PageNumber,
  RowsOfPage,
  SortingCol,
  SortType,
  Query,
  NewsCategoryId,
} = {}) {
  try {
    const params = {};

    if (PageNumber !== undefined) params.PageNumber = PageNumber;
    if (RowsOfPage !== undefined) params.RowsOfPage = RowsOfPage;
    if (SortingCol !== undefined && SortingCol !== "") params.SortingCol = SortingCol;
    if (SortType !== undefined && SortType !== "") params.SortType = SortType;
    if (Query !== undefined && Query !== "") params.Query = Query;
    if (NewsCategoryId !== undefined && NewsCategoryId !== "") params.NewsCategoryId = NewsCategoryId;

    const { data } = await axiosInstance.get("/News", { params });

    return data;
  } catch (error) {
    console.error("Error fetching news:", error);
    throw error;
  }
}

export { GetNews };