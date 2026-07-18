import React from "react";
import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
} from "reactstrap";
import { Form, Formik } from "formik";
import { ClassRoomFormFields, classRoomValidationSchema } from "./ClassRoomFormFields";

export const UpdateClassRoomModal = ({ open, handleModal, handleUpdateClassRoom, selectedClassRoom }) => {
    if (!selectedClassRoom) return null;

    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>ویرایش کلاس</ModalHeader>
            <Formik
                enableReinitialize
                initialValues={{
                    id: selectedClassRoom.id,
                    classRoomName: selectedClassRoom.classRoomName || "",
                    capacity: selectedClassRoom.capacity ?? "",
                    buildingId: selectedClassRoom.buildingId || "",
                }}
                validationSchema={classRoomValidationSchema}
                onSubmit={handleUpdateClassRoom}
            >
                {({ resetForm }) => (
                    <Form>
                        <ModalBody>
                            <ClassRoomFormFields />
                        </ModalBody>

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
                                ذخیره تغییرات
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};

export default UpdateClassRoomModal;