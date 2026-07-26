import { Badge, Button, Col, Input, Label, Modal, ModalBody, ModalFooter, ModalHeader, Row } from "reactstrap";
import { useBuildingbyId } from "../../utility/hooks/useBuildingbyId";
import { Field, Form, Formik } from "formik";
import { useEffect, useState } from "react";
import { useUpdateBuildingStatus } from "../../utility/hooks/useUpdateBuildingStatus";
import toast from "react-hot-toast";

export const BuildingDetailsModal = ({ open, handleModal, selectedBuilding,isValidCoordinate }) => {
    if (!selectedBuilding) return null;
    console.log("selectedBuilding", selectedBuilding.active);
    const { mutate: updateBuildingStatus, isPending } = useUpdateBuildingStatus();
    const [active, setActive] = useState(selectedBuilding.active ?? false);
    useEffect(() => {
        setActive(selectedBuilding.active ?? false);
    }, [selectedBuilding]);
    const handleActiveChange = (e) => {
        const value = e.target.checked;
        setActive(value);

        console.log(1111);

        const activData = !active
        console.log("active,", activData);
        updateBuildingStatus(
            {
                id: selectedBuilding.id,
                active: activData,
            },
            {
                onSuccess: () => {
                    toast.success("وضعیت ساختمان با موفقیت تغییر کرد");
                },
                onError: () => {
                    toast.error("خطا در تغییر وضعیت ساختمان");
                },
            }
        );
    };

    return (
        <Modal
            isOpen={open}
            toggle={handleModal}
            className="modal-md"
            backdrop="static"
        >
            <ModalHeader toggle={handleModal}>
                جزئیات ساختمان
            </ModalHeader>

            <ModalBody>
                <Row>
                    <Col md="12" className="mb-1">
                        <strong>نام ساختمان</strong>
                        <div className="text-muted">
                            {selectedBuilding.buildingName || "-"}
                        </div>
                    </Col>

                    <Col md="6" className="mb-1">
                        <strong>تعداد طبقات</strong>
                        <div className="text-muted">
                            {selectedBuilding.floor ?? "-"}
                        </div>
                    </Col>

                    <Col md="6" className="mb-1">
                        <strong>وضعیت</strong>
                        <div>
                            <Badge
                                color={
                                    selectedBuilding.active
                                        ? "light-success"
                                        : "light-secondary"
                                }
                                pill
                            >
                                {selectedBuilding.active
                                    ? "فعال"
                                    : "غیرفعال"}
                            </Badge>
                        </div>
                    </Col>


                    <Col md="6" className="mb-1">
                        <strong>Latitude</strong>
                        <div className="text-muted">
                            {selectedBuilding.latitude || "-"}
                        </div>
                    </Col>

                    <Col md="6" className="mb-1">
                        <strong>Longitude</strong>
                        <div className="text-muted">
                            {selectedBuilding.longitude || "-"}
                        </div>
                    </Col>


                    <Formik
                        initialValues={{
                            active: selectedBuilding.active ?? false,
                        }}
                        onSubmit={(values) => {
                            console.log(values);
                        }}
                    >

                        {({ values, setFieldValue }) => (
                            <Form>
                                <div className="form-check form-switch">
                                    <Input
                                        type="switch"
                                        id="active"
                                        checked={active}
                                        onChange={handleActiveChange}
                                        disabled={isPending}
                                    />

                                    <Label
                                        className="form-check-label"
                                        for="active"
                                    >
                                        {active ? "فعال" : "غیرفعال"}
                                    </Label>
                                </div>
                            </Form>
                        )}
                    </Formik>

                </Row>
            </ModalBody>

            <ModalFooter>
                <Button color="secondary" onClick={handleModal}>
                    بستن
                </Button>
            </ModalFooter>
        </Modal>
    );
};