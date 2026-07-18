import React from "react";
import { Col, Row, Input, Label } from "reactstrap";
import { ErrorMessage, Field } from "formik";
import * as Yup from "yup";
import { useBuilding } from "../../utility/hooks/useBuilding"; // ⚠️ مسیر رو مطابق پروژه‌ات اصلاح کن

export const classRoomValidationSchema = Yup.object({
    classRoomName: Yup.string().required("نام کلاس الزامی است"),
    capacity: Yup.number()
        .typeError("ظرفیت باید عدد باشد")
        .min(1, "ظرفیت باید حداقل ۱ باشد")
        .required("ظرفیت الزامی است"),
    buildingId: Yup.string().required("انتخاب ساختمان الزامی است"),
});

export const ClassRoomFormFields = () => {
    const { data: buildingsData } = useBuilding();
    const buildings = buildingsData || [];

    return (
        <Row className="g-2">
            <Col md="12" className="mt-1">
                <Label for="classRoomName">نام کلاس</Label>
                <Field
                    id="classRoomName"
                    name="classRoomName"
                    as={Input}
                    type="text"
                    placeholder="نام کلاس را وارد کنید"
                />
                <ErrorMessage
                    name="classRoomName"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>

            <Col md="6" className="mt-1">
                <Label for="capacity">ظرفیت</Label>
                <Field
                    id="capacity"
                    name="capacity"
                    as={Input}
                    type="number"
                    placeholder="ظرفیت کلاس"
                />
                <ErrorMessage
                    name="capacity"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>

            <Col md="6" className="mt-1">
                <Label for="buildingId">ساختمان</Label>
                <Field
                    id="buildingId"
                    name="buildingId"
                    as={Input}
                    type="select"
                >
                    <option value="" disabled>
                        یک ساختمان انتخاب کنید
                    </option>
                    {buildings.map((b) => (
                        <option key={b.id} value={b.id}>
                            {b.buildingName}
                        </option>
                    ))}
                </Field>
                <ErrorMessage
                    name="buildingId"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>
        </Row>
    );
};