import React, { Fragment, useState, useMemo } from "react";
import {
    Col,
    Row,
    UncontrolledButtonDropdown,
    Card,
    CardHeader,
    CardTitle,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Input,
    Label,
    Button,
    Badge,
    DropdownMenu,
    DropdownItem,
    DropdownToggle,

} from "reactstrap";
import {
    ChevronDown,
    CheckCircle,
    XCircle,
    Eye,
    Share,
    Printer,
    FileText,
    Grid,
    File,
    Copy,
    BookOpen,
    Clock,
    UserCheck
} from "react-feather";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import * as Yup from "yup";
import StatsHorizontal from "../../Global/StatsHorizontal";
import { useAcceptCourseReserve } from "../../../utility/hooks/useAcceptCourseReserve";
import useCourseGroups from "../../../utility/hooks/useCourseGroups";
import { ErrorMessage, Field, Form, Formik } from "formik";
import ReserveDetailsModal from "./ReserveDetailsModal";
import { AccReserveModal } from "../../Users/UserManage/UserDetails/Main/AccReserveModal";




export const CourseReserveList = ({ data }) => {


    console.log("data", data);

    const [currentPage, setCurrentPage] = useState(0);
    const [searchValue, setSearchValue] = useState("");

    const [detailsModal, setDetailsModal] = useState(false);
    const [accmodal, setAccmodal] = useState(false);
    const [selectedReserve, setSelectedReserve] = useState(null);
    const [selectedAccReserve, setSelectedAccReserve] = useState(null);

    const { mutate: acceptReserve, isPending } = useAcceptCourseReserve();

    const handleDetailsModal = (row = null) => {
        setSelectedReserve(row);
        setDetailsModal(!detailsModal);


    };
    const handleAcceptModal = (row = null) => {
        setSelectedAccReserve(row);
        setAccmodal(!accmodal);
    };

    const handleAccept = (values, { resetForm }) => {


        acceptReserve(
            {
                courseId: selectedAccReserve.courseId,
                courseGroupId: values.groupId,
                studentId: Number(selectedAccReserve.studentId),
            },

            {
                onSuccess: () => {
                    resetForm();
                    handleAcceptModal();
                },
            }
        );
    };
    const handleReject = (id) => {
        if (window.confirm("از رد این رزرو اطمینان دارید؟")) {
            // rejectCourseReserve(id);
        }
    };

    const tableData =
        data?.map((item) => ({
            id: item.id,
            courseId: item.courseId,
            courseName: item.courseName,
            studentName: item.studentName,
            studentId: item.studentId,
            accept: item.accept
        })) || [];

    // ** فیلتر جستجو به صورت مشتق‌شده (useMemo) به جای state جدا
    // این‌طوری هر بار که tableData (یعنی داده تازه بعد از تایید رزرو) عوض بشه،
    // نتیجه فیلتر هم خودش بازمحاسبه می‌شه و دیگه نیاز به رفرش دستی نیست
    const filteredData = useMemo(() => {
        if (!searchValue) return [];

        const value = searchValue.toLowerCase();

        return tableData.filter((item) => {
            const courseName = item.courseName?.toLowerCase() || "";
            const studentName = item.studentName?.toLowerCase() || "";
            const courseId = String(item.courseId || "").toLowerCase();
            const studentId = String(item.studentId || "");
            return (
                courseName.includes(value) ||
                studentName.includes(value) ||
                courseId.includes(value) ||
                studentId.includes(value)
            );
        });
    }, [tableData, searchValue]);

    const finalData = searchValue ? filteredData : tableData;

    // ** آماره‌های بالای صفحه
    const totalReserves = tableData.length;
    const acceptedReserves = useMemo(
        () => tableData.filter((item) => item.accept).length,
        [tableData]
    );
    const pendingReserves = totalReserves - acceptedReserves;

    const columns = [
        {
            name: "نام دوره",
            selector: (row) => row.courseName,
            sortable: true,
            minWidth: "220px"
        },
        {
            name: "نام دانشجو",
            selector: (row) => row.studentName,
            sortable: true
        },

        {
            name: "وضعیت",
            selector: (row) => row.accept,
            sortable: true,
            center: true,
            cell: (row) =>
                row.accept ? (
                    <Badge color="light-success">تایید شده</Badge>
                ) : (
                    <Badge color="light-warning">در انتظار تایید</Badge>
                )
        },
        {
            name: "عملیات",
            allowOverflow: true,
            minWidth: "150px",
            cell: (row) => (
                <div className="d-flex">
                    <Button.Ripple
                        color="flat-success"
                        className="btn-icon"
                        disabled={row.accept}
                        title="تایید دوره"
                        onClick={() => handleAcceptModal(row)}
                    >
                        <CheckCircle size={15} />
                    </Button.Ripple>

                    <Button.Ripple
                        color="flat-primary"
                        className="btn-icon"
                        title="جزییات"
                        onClick={() => handleDetailsModal(row)}
                    >
                        <Eye size={15} />
                    </Button.Ripple>
                </div>
            )
        }
    ];

    const handleFilter = (e) => {
        const value = e.target.value.toLowerCase();
        setSearchValue(value);
        setCurrentPage(0);
    };

    const handlePagination = (page) => {
        setCurrentPage(page.selected);
    };

    const CustomPagination = () => (
        <ReactPaginate
            previousLabel=""
            nextLabel=""
            forcePage={currentPage}
            onPageChange={(page) => handlePagination(page)}
            pageCount={
                searchValue.length
                    ? Math.ceil(filteredData.length / 7)
                    : Math.ceil(tableData.length / 7) || 1
            }
            breakLabel="..."
            pageRangeDisplayed={2}
            marginPagesDisplayed={2}
            activeClassName="active"
            pageClassName="page-item"
            breakClassName="page-item"
            nextLinkClassName="page-link"
            pageLinkClassName="page-link"
            breakLinkClassName="page-link"
            previousLinkClassName="page-link"
            nextClassName="page-item next-item"
            previousClassName="page-item prev-item"
            containerClassName="pagination react-paginate separated-pagination pagination-sm justify-content-end pe-1 mt-1"
        />
    );

    function convertArrayOfObjectsToCSV(array) {
        let result;
        const columnDelimiter = ",";
        const lineDelimiter = "\n";
        const keys = tableData.length ? Object.keys(tableData[0]) : [];
        result = "";
        result += keys.join(columnDelimiter);
        result += lineDelimiter;

        array.forEach((item) => {
            let ctr = 0;
            keys.forEach((key) => {
                if (ctr > 0) result += columnDelimiter;
                result += item[key];
                ctr++;
            });
            result += lineDelimiter;
        });

        return result;
    }

    function downloadCSV(array) {
        const link = document.createElement("a");
        let csv = convertArrayOfObjectsToCSV(array);
        if (csv === null) return;

        const filename = "course-reserves.csv";

        if (!csv.match(/^data:text\/csv/i)) {
            csv = `data:text/csv;charset=utf-8,${csv}`;
        }

        link.setAttribute("href", encodeURI(csv));
        link.setAttribute("download", filename);
        link.click();
    }

    return (
        <Fragment>
            <div className="app-user-list">
                <Row>
                    <Col lg="4" sm="6">
                        <StatsHorizontal
                            color="primary"
                            statTitle="تعداد کل رزروها"
                            icon={<BookOpen size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{totalReserves}</h3>}
                        />
                    </Col>

                    <Col lg="4" sm="6">
                        <StatsHorizontal
                            color="success"
                            statTitle="تایید شده"
                            icon={<UserCheck size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{acceptedReserves}</h3>}
                        />
                    </Col>

                    <Col lg="4" sm="6">
                        <StatsHorizontal
                            color="warning"
                            statTitle="در انتظار تایید"
                            icon={<Clock size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{pendingReserves}</h3>}
                        />
                    </Col>
                </Row>
            </div>

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست رزرو دوره‌ها</CardTitle>
                    <div className="d-flex mt-md-0 mt-1">
                        <UncontrolledButtonDropdown>
                            <DropdownToggle color="secondary" caret outline>
                                <Share size={15} />
                                <span className="align-middle ms-50">Export</span>
                            </DropdownToggle>
                            <DropdownMenu>
                                <DropdownItem className="w-100">
                                    <Printer size={15} />
                                    <span className="align-middle ms-50">Print</span>
                                </DropdownItem>
                                <DropdownItem className="w-100" onClick={() => downloadCSV(tableData)}>
                                    <FileText size={15} />
                                    <span className="align-middle ms-50">CSV</span>
                                </DropdownItem>
                                <DropdownItem className="w-100">
                                    <Grid size={15} />
                                    <span className="align-middle ms-50">Excel</span>
                                </DropdownItem>
                                <DropdownItem className="w-100">
                                    <File size={15} />
                                    <span className="align-middle ms-50">PDF</span>
                                </DropdownItem>
                                <DropdownItem className="w-100">
                                    <Copy size={15} />
                                    <span className="align-middle ms-50">Copy</span>
                                </DropdownItem>
                            </DropdownMenu>
                        </UncontrolledButtonDropdown>
                    </div>
                </CardHeader>

                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-end mt-1" md="6" sm="12">
                        <Label className="me-1" for="search-input">
                            جستجو
                        </Label>
                        <Input
                            className="dataTable-filter mb-50"
                            type="text"
                            bsSize="sm"
                            id="search-input"
                            value={searchValue}
                            onChange={handleFilter}
                        />
                    </Col>
                </Row>

                <div className="react-dataTable">
                    <DataTable
                        noHeader
                        pagination
                        columns={columns}
                        paginationPerPage={7}
                        className="react-dataTable"
                        sortIcon={<ChevronDown size={10} />}
                        paginationComponent={CustomPagination}
                        paginationDefaultPage={currentPage + 1}
                        data={finalData}
                    />
                </div>
            </Card>
            <AccReserveModal open={accmodal} handleModal={handleAcceptModal} handleReserve={handleAccept} courseId={selectedAccReserve?.courseId} />

            <ReserveDetailsModal
                open={detailsModal}
                onClose={handleDetailsModal}
                selectedReserve={selectedReserve}
            />
        </Fragment>
    );
};

export default CourseReserveList;