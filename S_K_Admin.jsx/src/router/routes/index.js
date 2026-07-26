import { Fragment, lazy } from "react";
import { Navigate } from "react-router-dom";
// ** Layouts
import BlankLayout from "@layouts/BlankLayout";
import VerticalLayout from "@src/layouts/VerticalLayout";
import HorizontalLayout from "@src/layouts/HorizontalLayout";
import LayoutWrapper from "@src/@core/layouts/components/layout-wrapper";

// ** Route Components
import PublicRoute from "@components/routes/PublicRoute";

// ** Utils
import { isObjEmpty } from "@utils";
import { Courses } from "../../pages/Courses/courses";
import CourseDetailsPage from "../../pages/Courses/CourseDetails/CourseDetailsPage";
import { CourseLevels } from "../../pages/Courses/CourseLevels/CourseLevels";
import { CourseGroups } from "../../pages/Courses/CourseGroups/CourseGroups";
import { CourseReserves } from "../../pages/Courses/CourseReserves/CourseReserves";
import { CourseTerms } from "../../pages/Courses/CourseTerms/CourseTerms";
import { CourseStatuses } from "../../pages/Courses/CourseStatuses/CourseStatuses";
import CoursePaymentsList from "../../pages/Courses/Payments/CoursePaymentsList";
import UserList from "../../pages/Users/UserManage/UserList";
import UserDetailsPage from "../../pages/Users/UserManage/UserDetails/UserDetails";
import { Assistances } from "../../pages/Users/UserManage/Assistances/Assistances";
// import WorkDetails from "../../pages/Users/UserManage/Assistances/WorkDetails";
import AssistanceWorks from "../../pages/Users/UserManage/Assistances/AssistanceWorks";
import NewsList from "../../pages/News/NewsList";
import NewsDetailPage from "../../pages/News/NewsDetail/NewsDetailPage";
import NewsCategoryList from "../../pages/News/NewsCategoryList";
import { CourseTechnologies } from "../../pages/Courses/CourseTechnologies/CourseTechnologies";
import { Buildings } from "../../pages/Building/Buildings";
import { Departments } from "../../pages/Departments/Departments";
import { Dashboard } from "../../pages/Dashboard/Dashboard";
import CourseComments from "../../pages/Courses/CourseDetails/CourseComments";
import { CourseAllComments } from "../../pages/Courses/CourseComments/CourseAllComments";
import { CalendarPage } from "../../pages/Calender/CalendarPage";
import AllTicketsList from "../../pages/Tickets/AllTicketsList";
import AdminTicketChat from "../../pages/Tickets/Adminticketchat";
import CalendarComponent from "../../view/apps/calendar/CalendarComponent";
import { AdminGroups } from "../../pages/AdminGroups/AdminGroups";
import SessionHomeworkList from "../../pages/Courses/CourseDetails/Main/SessionHomeworkList";
import { ClassRooms } from "../../pages/ClassRooms/ClassRooms";
import { CourseSocialMediaGroups } from "../../pages/Courses/CourseSocialMediaGroup/CourseSocialMediaGroups";
import { AllCourseComments } from "../../pages/Courses/Comments/AllCourseComments";
import { MyTickets } from "../../pages/MyTickets/MyTickets";

const getLayout = {
  blank: <BlankLayout />,
  vertical: <VerticalLayout />,
  horizontal: <HorizontalLayout />,
};

// ** Document title
const TemplateTitle = "%s - Vuexy React Admin Template";

// ** Default Route
const DefaultRoute = "/home";

const Home = lazy(() => import("../../pages/Home"));
const SecondPage = lazy(() => import("../../pages/SecondPage"));
const Login = lazy(() => import("../../pages/Login"));
const Register = lazy(() => import("../../pages/Register"));
const ForgotPassword = lazy(() => import("../../pages/ForgotPassword"));
const Error = lazy(() => import("../../pages/Error"));
const Sample = lazy(() => import("../../pages/Sample"));

// ** Merge Routes
const Routes = [
  {
    path: "/",
    index: true,
    element: <Navigate replace to={DefaultRoute} />,
  },
  {
    path: "/home",
    element: <Dashboard />,
  },
    {
    path: "/CourseSocialMediaGroups",
    element: <CourseSocialMediaGroups />,
  },
   {
    path: "/ClassRooms",
    element: <ClassRooms />,
  },
     {
    path: "/session/:sessionId/homeworks",
    element: <SessionHomeworkList />,
  },
   {
    path: "/AdminGroups",
    element: <AdminGroups />,
  },
  {
    path: "/Calendar",
    element: <CalendarComponent />,
  },
  {
    path: "/AllTicketsList",
    element: <AllTicketsList />,
  },
    {
    path: "/MyTickets",
    element: <MyTickets />,
  },
  {
    path: "/Adminticketchat/:id",
    element: <AdminTicketChat />,
  },
  {
    path: "/CalendarPage",
    element: <CalendarPage />,
  },
  {
    path: "/courses",
    element: <Courses />,
  },
  {
    path: "/CourseAllComments",
    element: <CourseAllComments />,
  },
  {
    path: "/courseDetails/:id",
    element: <CourseDetailsPage />,
  },
  {
    path: "/courseLevels",
    element: <CourseLevels />,
  },
  {
    path: "/courseGroups",
    element: <CourseGroups />,
  },
  {
    path: "/courseReserves",
    element: <CourseReserves />,
  },
  {
    path: "/CourseTerms",
    element: <CourseTerms />,
  },
  {
    path: "/CourseStatuses",
    element: <CourseStatuses />,
  },

  {
    path: "/CoursePayments",
    element: <CoursePaymentsList />,
  },
  {
    path: "/CourseTechnologies",
    element: <CourseTechnologies />,
  },
    {
    path: "/AllCourseComments",
    element: <AllCourseComments />,
  },
  {
    path: "/Users",
    element: <UserList />,
  },
  {
    path: "/UserDetails/:id",
    element: <UserDetailsPage />,
  },
  {
    path: "/Assistances",
    element: <Assistances />,
  },
  {
    path: "/News",
    element: <NewsList />,
  },
  {
    path: "/newsDetails/:id",
    element: <NewsDetailPage />,
  },
  {
    path: "/NewsCategories",
    element: <NewsCategoryList />,
  },
  {
    path: "/Buildings",
    element: <Buildings />,
  },
  {
    path: "/Departments",
    element: <Departments />,
  },
  //  {
  //   path: "/WorkDetails/:id",
  //   element: <WorkDetails />,
  // },
  {
    path: "/AssistanceWorks/:id",
    element: <AssistanceWorks />,
  },
  {
    path: "/sample",
    element: <Sample />,
  },
  {
    path: "/second-page",
    element: <SecondPage />,
  },

  {
    path: "/login",
    element: <Login />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/register",
    element: <Register />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/error",
    element: <Error />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "*",
    element: <Error />,
    meta: {
      layout: "blank",
    },
  },
];

const getRouteMeta = (route) => {
  if (isObjEmpty(route.element.props)) {
    if (route.meta) {
      return { routeMeta: route.meta };
    } else {
      return {};
    }
  }
};

// ** Return Filtered Array of Routes & Paths
const MergeLayoutRoutes = (layout, defaultLayout) => {
  const LayoutRoutes = [];

  if (Routes) {
    Routes.filter((route) => {
      let isBlank = false;
      // ** Checks if Route layout or Default layout matches current layout
      if (
        (route.meta && route.meta.layout && route.meta.layout === layout) ||
        ((route.meta === undefined || route.meta.layout === undefined) &&
          defaultLayout === layout)
      ) {
        const RouteTag = PublicRoute;

        // ** Check for public or private route
        if (route.meta) {
          route.meta.layout === "blank" ? (isBlank = true) : (isBlank = false);
        }
        if (route.element) {
          const Wrapper =
            // eslint-disable-next-line multiline-ternary
            isObjEmpty(route.element.props) && isBlank === false
              ? // eslint-disable-next-line multiline-ternary
              LayoutWrapper
              : Fragment;

          route.element = (
            <Wrapper {...(isBlank === false ? getRouteMeta(route) : {})}>
              <RouteTag route={route}>{route.element}</RouteTag>
            </Wrapper>
          );
        }

        // Push route to LayoutRoutes
        LayoutRoutes.push(route);
      }
      return LayoutRoutes;
    });
  }
  return LayoutRoutes;
};

const getRoutes = (layout) => {
  const defaultLayout = layout || "vertical";
  const layouts = ["vertical", "horizontal", "blank"];

  const AllRoutes = [];

  layouts.forEach((layoutItem) => {
    const LayoutRoutes = MergeLayoutRoutes(layoutItem, defaultLayout);

    AllRoutes.push({
      path: "/",
      element: getLayout[layoutItem] || getLayout[defaultLayout],
      children: LayoutRoutes,
    });
  });
  return AllRoutes;
};

export { DefaultRoute, TemplateTitle, Routes, getRoutes };
