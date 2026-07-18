import React from "react";
import { Col, Row, Input, Label } from "reactstrap";
import { ErrorMessage, Field } from "formik";
import * as Yup from "yup";
import useCourseList from "../../../utility/hooks/useCourseList";

export const socialMediaGroupValidationSchema = Yup.object({
    groupName: Yup.string().required("نام گروه الزامی است"),
    groupLink: Yup.string().required("لینک گروه الزامی است"),
    courseId: Yup.string().required("انتخاب دوره الزامی است"),
});

export const SocialMediaGroupFormFields = () => {
    const { data: coursesData } =  useCourseList({ pageNumber: 1, RowsOfPage: 1000 });
    
    const courses = coursesData?.courseDtos || [];
    return (
        <Row className="g-2">
            <Col md="12" className="mt-1">
                <Label for="groupName">نام گروه</Label>
                <Field
                    id="groupName"
                    name="groupName"
                    as={Input}
                    type="text"
                    placeholder="نام گروه را وارد کنید"
                />
                <ErrorMessage
                    name="groupName"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>

            <Col md="12" className="mt-1">
                <Label for="groupLink">لینک گروه</Label>
                <Field
                    id="groupLink"
                    name="groupLink"
                    as={Input}
                    type="text"
                    placeholder="مثال: https://t.me/example"
                />
                <ErrorMessage
                    name="groupLink"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>

            <Col md="12" className="mt-1">
                <Label for="courseId">دوره</Label>
                <Field
                    id="courseId"
                    name="courseId"
                    as={Input}
                    type="select"
                >
                    <option value="" disabled>
                        یک دوره انتخاب کنید
                    </option>
                    {courses.map((c) => (
                        <option key={c.id} value={c.courseId}>
                            {c.title}
                        </option>
                    ))}
                </Field>
                <ErrorMessage
                    name="courseId"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>
        </Row>
    );
};