import React from "react";
import Select from "react-select";
import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    Label,
    Row,
    Col
} from "reactstrap";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import useCourseList from "../../../../utility/hooks/useCourseList";

const AddorEditNewAssistanceModal = ({
    open,
    mode,
    handleAddModal,
    handleSubmit,
    selectedAssistance,
    assistances = [],
}) => {
    console.log("assistances", assistances);

    const assistanceOptions = assistances.map((item) => ({
        value: item.id,
        label:
            `${item.fName ?? ""} ${item.lName ?? ""}`.trim() || item.userName,
    }));
    const validationSchema = Yup.object({
        userId: Yup.number().required("انتخاب منتور الزامی است"),
    });

    return (
        <Modal
            isOpen={open}
            toggle={handleAddModal}
            className="modal-lg"
            backdrop="static"
        >
            <ModalHeader toggle={handleAddModal}>
                {mode === "add"
                    ? "افزودن منتور به دوره"
                    : "ویرایش منتور دوره"}
            </ModalHeader>

            <Formik
                initialValues={{
                    userId: selectedAssistance?.userId || ""
                }}
                enableReinitialize
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                {({ values, setFieldValue }) => (
                    <Form>
                        <ModalBody>
                            <Row className="g-2">


                                <Col md="6">
                                    <Label>منتور</Label>

                                    <Select
                                        options={assistanceOptions}
                                        value={
                                            assistanceOptions.find(
                                                (x) => x.value === values.userId
                                            ) || null
                                        }
                                        onChange={(option) =>
                                            setFieldValue("userId", option?.value)
                                        }
                                    />

                                    <ErrorMessage
                                        name="userId"
                                        component="div"
                                        className="text-danger mt-1"
                                    />
                                </Col>
                            </Row>
                        </ModalBody>

                        <ModalFooter>
                            <Button
                                type="button"
                                color="secondary"
                                onClick={handleAddModal}
                            >
                                انصراف
                            </Button>
                            <Button color="primary" type="submit">
                                {mode === "add" ? "ثبت" : "ذخیره تغییرات"}
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};

export default AddorEditNewAssistanceModal;