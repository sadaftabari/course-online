import React, { useState } from "react";
import {
    Card,
    CardHeader,
    CardBody,
    Badge,
    Nav,
    NavItem,
    NavLink,
    TabContent,
    TabPane,
} from "reactstrap";

import CourseListTab from "./CourseListTab";
import useCourseList from "../../../../../utility/hooks/useCourseList";
import useCourseGroups from "../../../../../utility/hooks/useCourseGroups";
import CourseReserveTab from "./CourseReserveTab";
import { useAcceptCourseReserve } from "../../../../../utility/hooks/useAcceptCourseReserve";
import { AccReserveModal } from "./AccReserveModal";
import useCourseCommentManagement from "../../../../../utility/hooks/useCourseCommentManagement";
import UserComments from "./UserComments";
import UserPayListPage from "./UserPayListPage";
import { UNSAFE_ErrorResponseImpl } from "react-router-dom";
import { RolesManageModal } from "./RolesManageModal";
import { UserNotifList } from "./UserNotifList";
import { UserSchedual } from "./UserSchedual";

export const Main = ({ user }) => {




    console.log("124r5ty", user);

    const { mutate: acceptReserve, isPending } = useAcceptCourseReserve();
    const [selectedAccReserve, setSelectedAccReserve] = useState(null);
    const [active, setActive] = useState("1");
    const [accmodal, setAccmodal] = useState(false);


    const toggle = (tab) => {
        if (active !== tab) setActive(tab);
    };
    const { data: allCourses, isLoading: courseLosding } = useCourseList({ pageNumber: 1, RowsOfPage: 1000 });

    const courseList = allCourses?.courseDtos || [];
    const userCourseIds = user?.courseStudent?.map(c => c.courseId) || [];
    const userReservesIds = user?.courseReserve?.map(c => c.courseId) || [];


    const userCourses = courseList.filter(course =>
        userCourseIds.includes(course.courseId)
    );
console.log("userCourses",userCourses);


    const handleAcceptModal = (item = null) => {
        setSelectedAccReserve(item);
        setAccmodal(!accmodal);
    };
    const handleAccept = (values, { resetForm }) => {


        acceptReserve(
            {
                courseId: selectedAccReserve.courseId,
                courseGroupId: values.groupId,
                studentId: Number(selectedAccReserve.userId),
            },

            {
                onSuccess: () => {
                    resetForm();
                    handleAcceptModal();
                },
            }
        );
    };

    return (
        <div className="container-fluid px-0">

            <Card className="mb-2 shadow-sm border-0">
                <CardBody className="p-1">
                    <Nav tabs fill className="vuexy-tabs">
                        <NavItem>
                            <NavLink active={active === "1"} onClick={() => toggle("1")}>
                                دوره های تایید شده
                            </NavLink>
                        </NavItem>

                        <NavItem>
                            <NavLink active={active === "2"} onClick={() => toggle("2")}>
                                دوره های رزرو شده
                            </NavLink>
                        </NavItem>

                        <NavItem>
                            <NavLink active={active === "3"} onClick={() => toggle("3")}>
                                نظرات
                            </NavLink>
                        </NavItem>

                        <NavItem>
                            <NavLink active={active === "4"} onClick={() => toggle("4")}>
                                پرداخت ها
                            </NavLink>
                        </NavItem>

                        <NavItem>
                            <NavLink active={active === "5"} onClick={() => toggle("5")}>
                                نوتیفیکیشن ها
                            </NavLink>
                        </NavItem>
                        <NavItem>
                            <NavLink active={active === "6"} onClick={() => toggle("6")}>
                                برنامه کلاسهای دانشجو
                            </NavLink>
                        </NavItem>


                    </Nav>
                </CardBody>
            </Card>

            {/* 🔷 CONTENT */}
            <TabContent activeTab={active}>

                {/* 1 */}
                <TabPane tabId="1">
                    <CourseListTab
                        courses={userCourses}
                        courseLosding={courseLosding}
                    />
                </TabPane>

                <TabPane tabId="2">
                    <div className="row g-2">
                        <div className="col-12">
                            <CourseReserveTab courses={user?.courseReserve} handleAcceptModal={handleAcceptModal} />
                        </div>
                    </div>
                </TabPane>

                <TabPane tabId="3">
                    <Card className="shadow-sm border-0">
                        <CardBody>
                            <UserComments userId={user?.id} />
                        </CardBody>
                    </Card>
                </TabPane>

                <TabPane tabId="4">
                    <Card className="shadow-sm border-0">
                        <CardHeader>پرداخت ها</CardHeader>
                        <CardBody>
                            <div className="mb-2">
                                <UserPayListPage studentId={user?.id} />
                            </div>

                        </CardBody>
                    </Card>
                </TabPane>
                <TabPane tabId="5">
                    <Card className="shadow-sm border-0">
                        <CardHeader>نوتیفیکیشن ها</CardHeader>
                        <CardBody>
                            <div className="mb-2">
                                <UserNotifList userId={user?.id} />
                            </div>

                        </CardBody>
                    </Card>
                </TabPane>
                <TabPane tabId="6">
                    <Card className="shadow-sm border-0">
                        <CardHeader>برنامه کلاسهای دانشجو </CardHeader>
                        <CardBody>
                            <div className="mb-2">
                                <UserSchedual userId={user?.id} />
                            </div>

                        </CardBody>
                    </Card>
                </TabPane>

            </TabContent>
            <AccReserveModal open={accmodal} handleModal={handleAcceptModal} handleReserve={handleAccept} courseId={selectedAccReserve?.courseId} />
        </div>
    );
};