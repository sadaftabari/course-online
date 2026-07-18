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

export const UpdateSocialMediaGroupModal = ({
    open,
    handleModal,
    handleUpdateSocialMediaGroup,
    selectedGroup,
}) => {
    if (!selectedGroup) return null;

    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>ویرایش گروه اجتماعی</ModalHeader>
            <Formik
                enableReinitialize
                initialValues={{
                    id: selectedGroup.id,
                    groupName: selectedGroup.groupName || "",
                    groupLink: selectedGroup.groupLink || "",
                    courseId: selectedGroup.courseId || "",
                }}
                validationSchema={socialMediaGroupValidationSchema}
                onSubmit={handleUpdateSocialMediaGroup}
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
                                ذخیره تغییرات
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};

export default UpdateSocialMediaGroupModal;