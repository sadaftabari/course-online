import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Row,
  Col,
  Badge
} from "reactstrap";
import {
  Eye,
  Heart,
  MessageCircle,
  Star
} from "react-feather";
import { NewsComments } from "./NewsComments";


export default function NewsMain({ news }) {
  const item = news?.detailsNewsDto;

  const [active, setActive] = useState("1");

  const toggle = (tab) => {
    if (active !== tab) setActive(tab);
  };

  if (!item) return null;

  return (
    <div className="container-fluid px-0">

      <Card className="mb-2 shadow-sm border-0">
        <CardBody className="p-1">
          <Nav tabs fill>

            <NavItem>
              <NavLink
                active={active === "1"}
                onClick={() => toggle("1")}
              >
                متن خبر
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink
                active={active === "2"}
                onClick={() => toggle("2")}
              >
                SEO
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink
                active={active === "3"}
                onClick={() => toggle("3")}
              >
                آمار
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink
                active={active === "4"}
                onClick={() => toggle("4")}
              >
                نظرات
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink
                active={active === "5"}
                onClick={() => toggle("5")}
              >
                اطلاعات
              </NavLink>
            </NavItem>

          </Nav>
        </CardBody>
      </Card>

      <TabContent activeTab={active}>

        {/* متن خبر */}

        <TabPane tabId="1">
          <Card className="shadow-sm border-0">
            <CardHeader>متن کامل خبر</CardHeader>

            <CardBody>

              <h5>{item.title}</h5>

              <hr />

              <div
                dangerouslySetInnerHTML={{
                  __html: item.describe
                }}
              />

            </CardBody>
          </Card>
        </TabPane>

        {/* SEO */}

      <TabPane tabId="2">
  <Card className="shadow-sm border-0">
    <CardHeader>اطلاعات SEO</CardHeader>

    <CardBody>
      <Row>

        <Col md="6" className="mb-2">
          <strong>Google Title</strong>
          <p>{item.googleTitle || "بدون مقدار"}</p>
        </Col>

        <Col md="6" className="mb-2">
          <strong>Short Link</strong>
          <p>{item.shortLink || "بدون مقدار"}</p>
        </Col>

        <Col md="12" className="mb-2">
          <strong>Google Description</strong>
          <p>{item.googleDescribe || "بدون مقدار"}</p>
        </Col>

        <Col md="12">
          <strong>Keywords</strong>

          <div className="d-flex flex-wrap gap-1 mt-1">
            {item.keyword ? (
              item.keyword.split(",").map((k, index) => (
                <Badge color="light-primary" key={index}>
                  {k.trim()}
                </Badge>
              ))
            ) : (
              <span>بدون مقدار</span>
            )}
          </div>

        </Col>

      </Row>
    </CardBody>
  </Card>
</TabPane>

        {/* آمار */}

        <TabPane tabId="3">
          <Card className="shadow-sm border-0">

            <CardHeader>آمار خبر</CardHeader>

            <CardBody>

              <Row>

                <Col lg="3" md="6" className="mb-2">
                  <div className="border rounded p-2 text-center">
                    <Eye className="mb-1" />
                    <h3>{item.currentView}</h3>
                    <small>بازدید</small>
                  </div>
                </Col>

                <Col lg="3" md="6" className="mb-2">
                  <div className="border rounded p-2 text-center">
                    <Heart className="mb-1 text-danger" />
                    <h3>{item.currentLikeCount}</h3>
                    <small>لایک</small>
                  </div>
                </Col>

                <Col lg="3" md="6" className="mb-2">
                  <div className="border rounded p-2 text-center">
                    <MessageCircle className="mb-1 text-success" />
                    <h3>{item.commentsCount}</h3>
                    <small>دیدگاه</small>
                  </div>
                </Col>

                <Col lg="3" md="6" className="mb-2">
                  <div className="border rounded p-2 text-center">
                    <Star className="mb-1 text-warning" />
                    <h3>{item.newsRate?.avg ?? 0}</h3>
                    <small>{item.newsRate?.count ?? 0} رأی</small>
                  </div>
                </Col>

              </Row>

            </CardBody>
          </Card>
        </TabPane>

        {/* نظرات */}

        <TabPane tabId="4">
          <NewsComments
            newsId={item.id}
          />
        </TabPane>

        {/* اطلاعات */}

        <TabPane tabId="5">
          <Card className="shadow-sm border-0">

            <CardHeader>اطلاعات تکمیلی</CardHeader>

            <CardBody>

              <table className="table">

                <tbody>

                  <tr>
                    <th width="180">نویسنده</th>
                    <td>{item.addUserFullName}</td>
                  </tr>

                  <tr>
                    <th>دسته بندی</th>
                    <td>{item.newsCatregoryName}</td>
                  </tr>

                  <tr>
                    <th>تاریخ انتشار</th>
                    <td>{item.insertDate}</td>
                  </tr>

                  <tr>
                    <th>آخرین بروزرسانی</th>
                    <td>{item.updateDate}</td>
                  </tr>

                  <tr>
                    <th>نمایش در اسلایدر</th>
                    <td>{item.isSlider ? "بله" : "خیر"}</td>
                  </tr>

                  <tr>
                    <th>وضعیت</th>
                    <td>{item.active ? "فعال" : "غیرفعال"}</td>
                  </tr>

                </tbody>

              </table>

            </CardBody>
          </Card>
        </TabPane>

      </TabContent>

    </div>
  );
}