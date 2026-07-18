import React, { useState } from "react";
import {
    Card,
    CardBody,
    Button,
    Badge,
    Spinner
} from "reactstrap";
import { Plus, Eye } from "react-feather";
import { useParams, useNavigate } from "react-router-dom";
import { useAssistanceWork } from "../../../../utility/hooks/useAssistanceWork";
import { useUpdateAssistanceWork } from "../../../../utility/hooks/useUpdateAssistanceWork";
import toast from "react-hot-toast";
import AssistanceWorkModal from "./AssistanceWorkModal";
import { useAddAssistanceWork } from "../../../../utility/hooks/useAddAssistanceWork";

export default function AssistanceWorks() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data, isLoading, isError } = useAssistanceWork();
    const { mutate: updateWork, isPending } = useUpdateAssistanceWork();
    const { mutate: addWork, isPending:addWorkisPending } = useAddAssistanceWork();
    const filteredData =
        data?.filter((item) => item.assistanceId === id) || [];


    const [openModal, setOpenModal] = useState(false);
    const [modalMode, setModalMode] = useState("add");
    const [selectedWork, setSelectedWork] = useState(null);

    const toggleModal = () => setOpenModal((p) => !p);
    const handleAddModal = () => {
        setModalMode("add");
        setSelectedWork(null);
        setOpenModal(true);
    };
    const handleEditModal = (item) => {
        setModalMode("edit");
        setSelectedWork(item);
        setOpenModal(true);
    };





    const handleEdit = (value) => {

        const data = {
            "worktitle": value.worktitle,
            "workDescribe": value.workDescribe,
            "assistanceId": value.assistanceId,
            workDate: new Date(value.workDate).toISOString(),
            "id": selectedWork.id
        }
        updateWork(data, {
            onSuccess: () => {
                toast.success("وظیفه با موفقیت ویرایش شد");
                handleEditModal();
            },
            onError: () => {
                toast.error("خطا در ویرایش وظیفه");
            },
        });
    };

    const handleAdd = (value) => {


        
        const data = {
            "worktitle": value.worktitle,
            "workDescribe": value.workDescribe,
            "assistanceId": value.assistanceId,
            workDate: new Date(value.workDate).toISOString(),
        }
        addWork(data, {
            onSuccess: () => {
                toast.success("وظیفه با موفقیت ثبت شد");
                toggleModal();
            }
        });
    };

    // ⛔ Loading
    if (isLoading) {
        return (
            <div className="text-center my-5">
                <Spinner color="primary" />
                <p className="mt-1">در حال دریافت وظایف...</p>
            </div>
        );
    }
    // ⛔ Error
    if (isError) {
        return (
            <div className="alert alert-danger">
                خطا در دریافت اطلاعات وظایف
            </div>
        );
    }

    return (
        <div className="container mt-2">

            {/* HEADER */}
            <div className="d-flex justify-content-between align-items-center mb-2">
                <h4 className="mb-0 fw-bold d-flex align-items-center gap-1">
                    لیست وظایف


                </h4>

                <Button
                    color="primary"
                    onClick={handleAddModal}
                >
                    <Plus size={16} className="me-50" />
                    افزودن وظیفه
                </Button>
            </div>

            {/* EMPTY STATE */}
            {filteredData.length === 0 ? (
                <Card className="text-center p-3">
                    <CardBody>هیچ وظیفه‌ای ثبت نشده است</CardBody>
                </Card>
            ) : (
                filteredData.map((item) => (
                    <Card key={item.id} className="mb-1 shadow-sm border-0">
                        <CardBody className="d-flex justify-content-between align-items-center">

                            {/* LEFT SIDE */}
                            <div>
                                <h5 className="mb-25 fw-bold">
                                    {item.worktitle}
                                </h5>

                                <small className="text-muted">
                                    {item.workDescribe?.slice(0, 60)}...
                                </small>

                                <div className="mt-1">
                                    <Badge color="light-primary" className="me-1">
                                        {new Date(item.workDate).toLocaleDateString("fa-IR")}
                                    </Badge>
                                    <Badge color="light-info">
                                        {filteredData?.[0]?.assistance?.user?.fName}{" "}
                                        {filteredData?.[0]?.assistance?.user?.lName}
                                    </Badge>

                                </div>
                            </div>

                            {/* RIGHT ACTION */}
                            <Button
                                color="primary"
                                size="sm"
                                onClick={() =>
                                    handleEditModal(item)
                                }
                            >

                                ویرایش وظیفه
                            </Button>

                        </CardBody>
                    </Card>
                ))
            )}


            <AssistanceWorkModal
                isOpen={openModal}
                toggle={toggleModal}
                mode={modalMode}
                data={selectedWork}
                assistanceId={id}
                onSubmit={
                    modalMode === "add"
                        ? handleAdd
                        : handleEdit
                }
            />        </div>
    );
}