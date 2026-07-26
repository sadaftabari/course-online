import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Components/Layout/MainLayout/MainLayout.jsx";
import RegisterLayout from "../Components/Layout/RegisterLayout.jsx";
import { InformationComplete } from "../Components/Auth/Register/InformationComplete.jsx";
import { Login } from "../Components/Auth/Login/Login.jsx";
import LoginLayout from "../Components/Layout/LoginLayout.jsx";
import Landing from "../Components/Landing/Landing.jsx";
import { ForgetPassLayout } from "../Components/Layout/ForgetPassLayout.jsx";
import { ForgetPassword } from "../Components/Auth/Login/forgetpassword/ForgetPassword.jsx";
import { Register } from "../Components/Auth/Register/Register.jsx";
import { NotFound } from "../Components/NotFound.jsx";
import { CourseList } from "../Components/CourseList/CourseList.jsx";
import News from "../Components/News/News.jsx";
import NewsDetail from "../Components/News/NewsDetail.jsx";
import Teacher from "../Components/Teachers/Teacher.jsx";
import CourseDetail from "../Components/CourseList/CourseDetail.jsx";
import LayoutDashboard from "../Components/Dashboard/LayoutDashboard.jsx";
import Favorite from "../Components/Dashboard/Favorite.jsx";
import Dashboard from "../Components/Dashboard/Dashboard.jsx";
import { LayoutDashboardProfile } from "../Components/Dashboard/LayoutDashboardProfile.jsx";
import { DashboardProfile } from "../Components/Dashboard/DashboardProfile.jsx";
import Reserves from "../Components/Dashboard/Reserves.jsx";
import Mynews from "../Components/Dashboard/FavoriteNews.jsx";
import MyCourses from "../Components/Dashboard/MyCourses.jsx";
import { SetNewPassword } from "../Components/Auth/Login/forgetpassword/SetNewPassword.jsx";
import PaymentResult from "../Components/Dashboard/PaymentResult.jsx";
import TicketChat from "../Components/Dashboard/Ticket/TicketChat.jsx";
import MyTicketList from "../Components/Dashboard/Ticket/MyTicketList.jsx";
import NotificationsList from "../Components/Dashboard/Notifications/NotificationsList.jsx";
import MyScheduleCalendar from "../Components/Dashboard/MyScheduleCalendar.jsx";
import { HomeWorks } from "../Components/Dashboard/HomeWorks/HomeWorks.jsx";
import { MyAccounts } from "../Components/Dashboard/MyAccounts/MyAccounts.jsx";
import { AboutUs } from "../Components/AboutUs/AboutUs.jsx";
import CodeEditor from "../Components/Dashboard/Editor.jsx";
import CodeEditor2 from "../Components/Dashboard/Editor2.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "",
        element: <Landing />,
      },
      
      {
        path: "Courses",
        element: <CourseList />,
      },
      {
        path: "News",
        element: <News />,
      },
      {
        path: "Teacher",
        element: <Teacher />,
      },
      {
        path: "aboutUs",
        element: <AboutUs />,
      },
      {
        path: "NewsDetail/:id",
        element: <NewsDetail />,
      },
      {
        path: "CourseDetail/:id",
        element: <CourseDetail />,
      },
    ],
  },
  {
    path: "/register",
    element: <RegisterLayout />,
    children: [
      {
        path: "",
        element: <Register />,
      },

      {
        path: "InformationComplete",
        element: <InformationComplete />,
      },
    ],
  },
  {
    path: "/login",
    element: <LoginLayout />,
    children: [
      {
        index: true,
        element: <Login />,
      },
    ],
  },
  {
    path: "/forgetPassword",
    element: <ForgetPassLayout />,
    children: [
      {
        index: true,
        element: <ForgetPassword />,
      },
    ],
  },
  {
    path: "/resetPassword/:code",
    element: <ForgetPassLayout />,
    children: [
      {
        index: true,
        element: <SetNewPassword />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
  {
    path: "dashboard",
    element: <LayoutDashboard />,
    children: [
      {
        path: "",
        element: <Dashboard />,
      },
      {
        path: "MyCourses",
        element: <MyCourses />,
      },
      {
        path: "Reserves",
        element: <Reserves />,
      },
      {
        path: "Favorite",
        element: <Favorite />,
      },
      {
        path: "favoriteNews",
        element: <Mynews />,
      },
      {
        path: "payment/result",
        element: <PaymentResult />,
      },
      {
        path: "TicketChat/:id",
        element: <TicketChat />,
      },
       {
        path: "Editor",
        element: <CodeEditor/>,
      },
         {
        path: "Editor2",
        element: <CodeEditor2/>,
      },
      {
        path: "MyScheduleCalendar",
        element: <MyScheduleCalendar />,
      },
      {
        path: "MyTicketList",
        element: <MyTicketList />,
      },
      {
        path: "NotificationsList",
        element: <NotificationsList />,
      },
         {
        path: "MyAccounts",
        element: <MyAccounts />,
      },
      {
        path: "homeworklist",
        element: <HomeWorks />,
      },
      {
        path: "profile",
        element: <LayoutDashboardProfile />,
        children: [
          {
            path: "",
            element: <DashboardProfile />,
          },
        ],
      },
    ],
  },
]);

export default router;
