import React from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Row,
  Col,
  Label,
  Input,
  Button
} from "reactstrap";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import useCourseGroups from "../../../../../utility/hooks/useCourseGroups";
import { useNavigate } from "react-router-dom";


export const AccReserveModal = ({ open, handleModal, handleReserve,courseId }) => {
    const { data: groupsData } = useCourseGroups({
        pageNumber: 1,
        rowsOfPage: 1000
    });

 const navigate = useNavigate();
    console.log("courseId", courseId);
    console.log("groupsData", groupsData);
    const filteredGroups =
  groupsData?.courseGroupDtos?.filter(
    (group) => group.CourseId === courseId
  ) || [];
    console.log("groufilteredGroupspsData", filteredGroups);

    const validationSchema = Yup.object({
        groupId: Yup.string().required("انتخاب گروه الزامی است"),
    });

    return (
        <Modal
            isOpen={open}
            toggle={handleModal}
            className="modal-lg"
            backdrop="static"
        >
            <ModalHeader toggle={handleModal}>
                رزرو گروه
            </ModalHeader>
            <Formik
                initialValues={{
                    groupId: "",
                }}
                validationSchema={validationSchema}
                onSubmit={handleReserve}
            >
                {({ resetForm }) => (
                    <Form>
                        <ModalBody>
                            <Row className="g-2">

                                <Col md="12">
                                    <Label>انتخاب گروه</Label>

                                    <Field name="groupId" as={Input} type="select">
                                        <option value="">انتخاب گروه</option>

                                        {filteredGroups?.map((group) => (
                                            <option key={group.id} value={group.id}>
                                                {group.groupName}
                                            </option>
                                        ))}
                                    </Field>

                                    <ErrorMessage
                                        name="groupId"
                                        component="div"
                                        className="text-danger mt-1"
                                    />
                                </Col>

                            </Row>

{filteredGroups.length === 0 && (
  <div className="flex flex-col items-center justify-center py-8">
    <p className="mb-4 text-center text-sm text-gray-500">
      این دوره هنوز هیچ گروهی ندارد.
    </p>

 <Button
      color="primary"
      onClick={() => navigate("/courseGroups")}
    >
     ایجاد گروه
    </Button>
  </div>
)}                        </ModalBody>

                        <ModalFooter>
                            <Button
                                color="secondary"
                                type="button"
                                onClick={() => {
                                    resetForm();
                                    handleModal();
                                }}
                            >
                                انصراف
                            </Button>

                            <Button color="primary" type="submit">
                                تایید رزرو
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};