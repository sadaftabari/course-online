import React from "react";
import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
} from "reactstrap";
import { Form, Formik } from "formik";
import {
    SocialMediaGroupFormFields,
    socialMediaGroupValidationSchema,
} from "./SocialMediaGroupFormFields";

export const AddSocialMediaGroupModal = ({ open, handleModal, handleAddSocialMediaGroup }) => {
    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>افزودن گروه اجتماعی جدید</ModalHeader>
            <Formik
                initialValues={{
                    groupName: "",
                    groupLink: "",
                    courseId: "",
                }}
                validationSchema={socialMediaGroupValidationSchema}
                onSubmit={handleAddSocialMediaGroup}
            >
                {({ resetForm }) => (
                    <Form>
                        <ModalBody>
                            <SocialMediaGroupFormFields />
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
                                ثبت گروه
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};

export default AddSocialMediaGroupModal;