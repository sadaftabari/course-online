import { Mail, Home, Airplay, Circle, Calendar, Users, BookOpen, FileText, Briefcase, MessageSquare, Cast } from "react-feather";

export default [
  {
    id: "home",
    title: "Home",
    icon: <Home size={20} />,
    navLink: "/home",
  },
  {
    id: "secondPage",
    title: "Second Page",
    icon: <Mail size={20} />,
    navLink: "/second-page",
  },
  {
    id: "userManagment",
    title: " مدیریت اعضا",
    icon: <Users size={20} />,
    // navLink: "/sample",
    children: [
      {
        id: "usersList",
        title: "لیست اعضا ",
        icon: <Circle size={12} />,
        navLink: "/Users",
      },
      {
        id: "assistancesList",
        title: "لیست منتور ها ",
        icon: <Circle size={12} />,
        navLink: "/Assistances",
      },

    ],
  },
  {
    id: "courseManagment",
    title: "مدیریت دوره ها",
    icon: <BookOpen size={20} />,
    // navLink: "/sample",
    children: [
      {
        id: "coursesList",
        title: "لیست دوره ها",
        icon: <Circle size={12} />,
        navLink: "/courses",
      },
       {
        id: "courseTechnologiesList",
        title: "لیست تکنولوژی ها ",
        icon: <Circle size={12} />,
        navLink: "/CourseTechnologies",
      },
      {
        id: "courseGroupsList",
        title: "لیست گروه ها ",
        icon: <Circle size={12} />,
        navLink: "/courseGroups",
      },
      {
        id: "courseTermsList",
        title: "لیست ترم ها ",
        icon: <Circle size={12} />,
        navLink: "/courseTerms",
      },
      {
        id: "courseStatusesList",
        title: "لیست وضعبت ها ",
        icon: <Circle size={12} />,
        navLink: "/CourseStatuses",
      },
      {
        id: "coursePaymentsList",
        title: "لیست پرداخت ها ",
        icon: <Circle size={12} />,
        navLink: "/CoursePayments",
      },
      {
        id: "courseReservesList",
        title: "لیست رزرو ها ",
        icon: <Circle size={12} />,
        navLink: "/courseReserves",
      },
      {
        id: "courseLevelsList",
        title: "لیست سطح ها ",
        icon: <Circle size={12} />,
        navLink: "/courseLevels",
      },
    ],
  },
   {
    id: "newsManagment",
    title: "مدیریت اخبار",
    icon: <FileText size={20} />,
    // navLink: "/sample",
    children: [
      {
        id: "newsList",
        title: "لیست اخبار",
        icon: <Circle size={12} />,
        navLink: "/News",
      },
      {
        id: "newsCategoriesList",
        title: "لیست دسته بندی ها ",
        icon: <Circle size={12} />,
        navLink: "/NewsCategories",
      },
  
    ],
  },
    {
    id: "buildingManagment",
    title: "مدیریت ساختمان ها  ",
    icon: <Cast size={20} />,
    // navLink: "/sample",
    children: [
      {
        id: "buildingsList",
        title: "لیست ساختمان ها",
        icon: <Circle size={12} />,
        navLink: "/Buildings",
      },
           {
        id: "classroomList",
        title: "لیست کلاس ها",
        icon: <Circle size={12} />,
        navLink: "/ClassRooms",
      },
  
    ],
  },
   {
    id: "departmentManagment",
    title: "مدیریت دپارتمان ها  ",
    icon: <Briefcase size={20} />,
    // navLink: "/sample",
    children: [
      {
        id: "departmentsList",
        title: "لیست دپارتمان ها",
        icon: <Circle size={12} />,
        navLink: "/Departments",
      },
      
  
    ],
  },
   {
    id: "tickettManagment",
    title: "مدیریت تیکت ها  ",
    icon: <MessageSquare size={20} />,
    // navLink: "/sample",
    children: [
      {
        id: "allTicketsList",
        title: "لیست تیکت ها",
        icon: <Circle size={12} />,
        navLink: "/AllTicketsList",
      },
      
  
    ],
  },
   {
    id: "calender",
    title: "  مدیزیت گروه های ادمین  ",
    icon: <MessageSquare size={20} />,
    navLink: "/AdminGroups",
 
  },
  {
    id: "calender",
    title: "  تقویم  ",
    icon: <Calendar size={20} />,
    navLink: "/Calendar",
 
  },
];