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

export const AddClassRoomModal = ({ open, handleModal, handleAddClassRoom }) => {
    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>افزودن کلاس جدید</ModalHeader>
            <Formik
                initialValues={{
                    classRoomName: "",
                    capacity: "",
                    buildingId: "",
                }}
                validationSchema={classRoomValidationSchema}
                onSubmit={handleAddClassRoom}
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
                                ثبت کلاس
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};

export default AddClassRoomModal;