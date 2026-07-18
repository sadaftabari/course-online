import React, { useMemo, useState } from "react";
import DataTable from "react-data-table-component";
import {
    Button,
    Badge,
    Spinner,
} from "reactstrap";
import {
    Eye,
    Edit,
    Clipboard,
    Plus,
} from "react-feather";
import { useNavigate } from "react-router-dom";

import { useCourseAssistance } from "../../../../utility/hooks/useCourseAssistance";
import { useUserManagement } from "../../../../utility/hooks/useUserManagement";
import { postAddcourseAssistance } from "../../../../services/postAddcourseAssistance";
import { useAddCourseAssistance } from "../../../../utility/hooks/useAddCourseAssistance";
import { useEditCourseAssistance } from "../../../../utility/hooks/useEditCourseAssistance";
import AddorEditNewAssistanceModal from "../../../Users/UserManage/Assistances/AddorEditNewAssistanceModal";

export default function CourseAssistList({ courseId }) {
    const navigate = useNavigate();

    const { data, isLoading, isError } = useCourseAssistance();
    const { data: users, isLoading: usersLoading, isError: usersErroe } = useUserManagement({
        PageNumber: 1,
        RowsOfPage: 10000,
    });
    const { mutate: addCourseAssistance, isPending } = useAddCourseAssistance();
    const [modalMode, setModalMode] = useState("add");
    const [selectedAssistance, setSelectedAssistance] = useState(null);
    const [addModal, setAddModal] = useState(false);

    const handleAddModal = () => {
        setModalMode("add");
        setSelectedAssistance(null);
        setAddModal(true);
    };
    const handleEditModal = (row) => {
        setModalMode("edit");
        setSelectedAssistance(row);
        setAddModal(true);
    };
    const handleAddAssistance = (values, { resetForm }) => {
        console.log("09", values);

        const data = {
            "courseId": courseId,
            "userId": values.userId
        }


        addCourseAssistance(data, {
            onSuccess: () => {
                resetForm();
                handleAddModal();
            },
        });
    };
    const { mutate: editCourseAssistance } = useEditCourseAssistance();

    const handleEditAssistance = (values, { resetForm }) => {
        const data = {
            "courseId": courseId,
            "userId": values.userId,
             "id": selectedAssistance.id,
        }
        editCourseAssistance(
            data,
            {
                onSuccess: () => {
                    resetForm();
                    setAddModal(false);
                },
            }
        );
    };

    const assists = useMemo(() => {
        if (!data) return [];
        return data.filter((item) => item.courseId === courseId);
    }, [data, courseId]);

    const columns = [
        {
            name: "منتور",
            grow: 2,
            cell: (row) => (
                <div>
                    <div className="fw-bold">{row.assistanceName}</div>
                    <small className="text-muted">
                        #{row.userId}
                    </small>
                </div>
            ),
        },

        {
            name: "تاریخ ثبت",
            cell: (row) =>
                new Date(row.inserDate).toLocaleDateString("fa-IR"),
        },

        {
            name: "وضعیت",
            center: true,
            cell: () => (
                <Badge color="light-success">
                    فعال
                </Badge>
            ),
        },

        {
            name: "عملیات",
            width: "260px",
            cell: (row) => (
                <div className="d-flex gap-50">

                    <Button
                        size="sm"
                        color="flat-info"
                        title="مشاهده اطلاعات منتور"
                        onClick={() => navigate(`/UserDetails/${row.userId}`)}
                    >
                        <Eye size={16} />
                    </Button>

                    <Button
                        size="sm"
                        color="flat-warning"
                        title="وظایف منتور"
                        onClick={() => navigate(`/AssistanceWorks/${row.id}`)}
                    >
                        <Clipboard size={16} />
                    </Button>

                    <Button
                        size="sm"
                        color="flat-primary"
                        title="ویرایش"
                        onClick={() => handleEditModal(row)}
                    >
                        <Edit size={16} />
                    </Button>

                </div>
            ),
        },
    ];

    if (isLoading)
        return (
            <div className="text-center py-3">
                <Spinner />
            </div>
        );

    if (isError)
        return (
            <div className="text-danger">
                خطا در دریافت اطلاعات
            </div>
        );

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-2">

                <h5 className="mb-0">
                    منتورهای دوره
                </h5>

                <Button
                    color="primary"
                    onClick={handleAddModal}
                >
                    <Plus size={16} className="me-50" />
                    افزودن منتور
                </Button>
            </div>

            <DataTable
                noHeader
                responsive
                striped
                pagination
                columns={columns}
                data={assists}
                noDataComponent="منتوری برای این دوره ثبت نشده است."
            />
            <AddorEditNewAssistanceModal
                open={addModal}
                mode={modalMode}
                selectedAssistance={selectedAssistance}
                handleAddModal={() => setAddModal(false)}
                handleSubmit={modalMode === "add"
                    ? handleAddAssistance
                    : handleEditAssistance}
                assistances={users?.listUser}
            />
        </>
    );
}