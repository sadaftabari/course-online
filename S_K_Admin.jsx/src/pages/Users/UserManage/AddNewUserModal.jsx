const AddNewUserModal = ({ open, handleModal, handleAddLevel }) => {
    const validationSchema = Yup.object({
        levelName: Yup.string().required("نام سطح الزامی است")
    });

    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>ساخت سطح جدید</ModalHeader>

            <Formik
                initialValues={{ levelName: "", inputFile: "" }}
                validationSchema={validationSchema}
                onSubmit={handleAddLevel}
            >
                {({ setFieldValue }) => (
                    <Form>
                        <ModalBody>
                            <Row className="g-2">
                                <Col md="6">
                                    <Label>آیکون سطح</Label>
                                    <Input
                                        type="file"
                                        onChange={(event) => {
                                            setFieldValue("inputFile", event.currentTarget.files[0]);
                                        }}
                                    />
                                </Col>

                                <Col md="6">
                                    <Label>نام سطح</Label>
                                    <Field name="levelName" as={Input} />
                                    <ErrorMessage name="levelName" component="div" className="text-danger mt-1" />
                                </Col>
                            </Row>
                        </ModalBody>

                        <ModalFooter>
                            <Button type="button" color="secondary" onClick={handleModal}>
                                انصراف
                            </Button>
                            <Button type="submit" color="primary">
                                ثبت سطح
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};
export default AddNewUserModal;