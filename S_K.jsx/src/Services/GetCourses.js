import { axiosInstance } from "./interceptor";

async function GetCourses({
    levels,
    teacherIds,
    CatId,
    CostUp,
    CostDown,
    currentPage,
    CoursesPerPage,
    Query,
    sortingCol,
    sortType
}) {



    const levelsAsString =
        levels?.join(",") || "";

    const catsAsString =
        CatId?.join(",") || "";
    const teachersAsString =
        teacherIds?.join(",") || "";

    try {

        const params = {};
        params.RowsOfPage = CoursesPerPage;

        params.PageNumber = currentPage;

        if (levelsAsString) {
            params.courseLevelId = levelsAsString;
        }
        if (teachersAsString) {
            params.TeacherId = teachersAsString;
        }

        if (catsAsString) {
            params.ListTech = catsAsString;
        }

        if (CostDown !== undefined) {
            params.CostDown = CostDown;
        }

        if (CostUp !== undefined) {
            params.CostUp = CostUp;
        }
        if (Query !== undefined) {
            params.Query = Query;
        }
        if (sortingCol !== undefined) {
            params.SortingCol = sortingCol;
        }

        if (sortType !== undefined) {
            params.SortType = sortType;
        }

        params.TechCount = 1;
        console.log("params", params);


        const { data } = await axiosInstance.get(
            "/Home/GetCoursesWithPagination",
            { params }
        );

        return data;

    } catch (error) {

        console.error("Error fetching courses:", error);

        throw error;
    }
}

export { GetCourses };