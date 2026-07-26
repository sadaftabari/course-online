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

import DeviceChart from "../../../Global/DeviceChart";
import { CapacityProgress } from "../../../Global/CapacityProgress";
import StudentsTable from "../StudentsTable";
import CourseSchedule from "../CourseSchedule";
import PaymentsSummary from "../PaymentsSummary";
import { useCourseComments } from "../../../../utility/hooks/useCourseComments";
import CourseComments from "../CourseComments";
import CourseAssistList from "./CourseAssistList";
import CourseDetailGroupList from "../CourseDetailGroupList";
import useCourseCommentManagement from "../../../../utility/hooks/useCourseCommentManagement";

export const Main = ({ course }) => {
  const { data: commentsData, isLoading: commentsLoading, error: commentsError } = useCourseCommentManagement({
    PageNumber: 1,
    RowsOfPage: 10000000,
  });

  const courseComments = commentsData?.comments?.filter(
    (comment) => comment.courseId === course.courseId
  );

  const [active, setActive] = useState("1");

  const toggle = (tab) => {
    if (active !== tab) setActive(tab);
  };

  const renderDescription = (description) => {
    if (!description) {
      return <p>توضیحی ثبت نشده است</p>;
    }


    try {
      const data = JSON.parse(description);

      if (data && typeof data === "object" && Array.isArray(data.blocks)) {
        return data.blocks.map((block, index) => {
          switch (block.type) {
            case "header":
              switch (block.data.level) {
                case 1:
                  return <h1 key={index}>{block.data.text}</h1>;
                case 2:
                  return <h2 key={index}>{block.data.text}</h2>;
                case 3:
                  return <h3 key={index}>{block.data.text}</h3>;
                default:
                  return <h4 key={index}>{block.data.text}</h4>;
              }

            case "paragraph":
              return <p key={index}>{block.data.text}</p>;

            case "list":
              return block.data.style === "ordered" ? (
                <ol key={index}>
                  {block.data.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ol>
              ) : (
                <ul key={index}>
                  {block.data.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              );

            default:
              return null;
          }
        });
      }
    } catch {
    }

    return (
      <div
        className="ql-editor p-0"
        dangerouslySetInnerHTML={{ __html: description }}
      />
    );
  };

  return (
    <div className="container-fluid px-0">

      <Card className="mb-2 shadow-sm border-0">
        <CardBody className="p-1">
          <Nav tabs fill className="vuexy-tabs">
            <NavItem>
              <NavLink active={active === "1"} onClick={() => toggle("1")}>
                توضیح
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink active={active === "2"} onClick={() => toggle("2")}>
                پرداخت‌ها
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink active={active === "3"} onClick={() => toggle("3")}>
                آمار
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink active={active === "4"} onClick={() => toggle("4")}>
                دانشجویان
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink active={active === "5"} onClick={() => toggle("5")}>
                زمان‌بندی
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink active={active === "6"} onClick={() => toggle("6")}>
                نظرات
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink active={active === "7"} onClick={() => toggle("7")}>
                منتورها
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink active={active === "8"} onClick={() => toggle("8")}>
                گروه ها
              </NavLink>
            </NavItem>
          </Nav>
        </CardBody>
      </Card>

      <TabContent activeTab={active}>

        <TabPane tabId="1">
          <Card className="shadow-sm border-0">
            <CardHeader>توضیح دوره</CardHeader>
            <CardBody>
              {renderDescription(course.describe)}
            </CardBody>
          </Card>
        </TabPane>

        <TabPane tabId="2">
          <div className="row g-2">
            <div className="col-12">
              <PaymentsSummary payments={course?.payments} CourseId={course.courseId} CourseName={course.title} />
            </div>
          </div>
        </TabPane>

        <TabPane tabId="3">
          <Card className="shadow-sm border-0">
            <CardBody>
              <DeviceChart course={course} />
            </CardBody>
          </Card>
        </TabPane>

        <TabPane tabId="4">
          <Card className="shadow-sm border-0">
            <CardHeader>دانشجویان</CardHeader>
            <CardBody>
              <div className="mb-2">
                <CapacityProgress course={course} />
              </div>
              <StudentsTable students={course?.courseStudent} />
            </CardBody>
          </Card>
        </TabPane>

        <TabPane tabId="5">
          <Card className="shadow-sm border-0">
            <CardHeader>زمان‌بندی کلاس‌ها</CardHeader>
            <CardBody>
              <CourseSchedule schedules={course?.courseSchedules} courseId={course?.courseId} />
            </CardBody>
          </Card>
        </TabPane>

        <TabPane tabId="6">
          <CourseComments
            commentdata={courseComments}
            commentisLoading={commentsLoading}
            commenterror={commentsError}
            courseId={course?.courseId}
          />
        </TabPane>

        <TabPane tabId="7">
          <Card className="shadow-sm border-0">
            <CardHeader>منتورهای دوره</CardHeader>
            <CardBody>
              <CourseAssistList courseId={course?.courseId} />
            </CardBody>
          </Card>
        </TabPane>

        <TabPane tabId="8">
          <Card className="shadow-sm border-0">
            <CardHeader>گروه های دوره</CardHeader>
            <CardBody>
              <CourseDetailGroupList courseId={course?.courseId} teacherId={course?.teacherId} />
            </CardBody>
          </Card>
        </TabPane>
      </TabContent>

    </div>
  );
};