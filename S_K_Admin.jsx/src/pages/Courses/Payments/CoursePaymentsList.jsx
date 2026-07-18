import React, { Fragment, useState, useMemo, useEffect } from "react";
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
    Label,
    Button,
    Badge,
    DropdownMenu,
    DropdownItem,
    DropdownToggle
} from "reactstrap";
import {
    ChevronDown,
    Eye,
    CreditCard,
    CheckCircle,
    XCircle,
    Share,
    Printer,
    FileText,
    Grid,
    File,
    Copy
} from "react-feather";
import Select from "react-select";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import { useLocation } from "react-router-dom";
import StatsHorizontal from "../../Global/StatsHorizontal";
import { useGetCoursePayments } from "../../../utility/hooks/useGetCoursePayments";
import useCourseList from "../../../utility/hooks/useCourseList";
import { useCourseGroupDetails } from "../../../utility/hooks/useCourseGroupDetails";
import { useCoursePaymentDetails } from "../../../utility/hooks/useCoursePaymentDetails";

const formatDate = (isoDate) => {
    if (!isoDate) return "-";
    const date = new Date(isoDate);
    return date.toLocaleDateString("fa-IR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
};

const formatPrice = (value) => {
    if (value === null || value === undefined || value === "") return "-";
    return Number(value).toLocaleString("fa-IR") + " تومان";
};

const PaymentDetailModal = ({ open, handleModal, selectedPayment, courseNameMap }) => {
    if (!selectedPayment) return null;
    const { data: selectedPaymentDetail } = useCoursePaymentDetails(selectedPayment.id);
    console.log("selectedPaymentDetail", selectedPaymentDetail);
    console.log("selectedPayment", selectedPayment);


    const courseName = courseNameMap?.[selectedPayment.courseId] || selectedPayment.courseId;

    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>جزئیات پرداخت</ModalHeader>

            <ModalBody>
                <Row className="g-2">
                    <Col md="6">
                        <Label className="fw-bold d-block">دوره</Label>
                        <span>{courseName}</span>
                    </Col>

                    <Col md="6">
                        <Label className="fw-bold d-block">شماره فاکتور پرداخت</Label>
                        <span>{selectedPaymentDetail?.PaymentInvoiceNumber || "-"}</span>
                    </Col>

                    <Col md="6">
                        <Label className="fw-bold d-block">تاریخ پرداخت</Label>
                        <span>{formatDate(selectedPaymentDetail?.PeymentDate)}</span>
                    </Col>

                    <Col md="6">
                        <Label className="fw-bold d-block">تاریخ ثبت</Label>
                        <span>{formatDate(selectedPaymentDetail?.instertDate)}</span>
                    </Col>

                    <Col md="6">
                        <Label className="fw-bold d-block">مبلغ پرداختی</Label>
                        <span>{formatPrice(selectedPaymentDetail?.Paid)}</span>
                    </Col>

                    <Col md="6">
                        <Label className="fw-bold d-block">وضعیت تایید</Label>
                        <div>
                            {selectedPaymentDetail?.accept ? (
                                <Badge color="light-success" pill>
                                    <CheckCircle size={13} className="me-1" />
                                    تایید شده
                                </Badge>
                            ) : (
                                <Badge color="light-danger" pill>
                                    <XCircle size={13} className="me-1" />
                                    تایید نشده
                                </Badge>
                            )}
                        </div>
                    </Col>

                    <Col md="12">
                        <Label className="fw-bold d-block">تصویر فیش پرداخت</Label>
                        {selectedPaymentDetail?.paymentImage ? (
                            <img
                                src={selectedPayment.paymentImage}
                                alt="تصویر فیش پرداخت"
                                style={{ maxWidth: "100%", maxHeight: 350, borderRadius: 8 }}
                            />
                        ) : (
                            <span>تصویری ثبت نشده است</span>
                        )}
                    </Col>
                </Row>
            </ModalBody>
        </Modal>
    );
};

export const CoursePaymentsList = () => {

    const { data: courses } = useCourseList({ PageNumber: 1, RowsOfPage: 1000 });
    console.log("courses", courses);
    const location = useLocation();

    const preselectedCourseId = location.state?.courseId;




    const [detailModal, setDetailModal] = useState(false);
    const [selectedPayment, setSelectedPayment] = useState(null);
    const [currentPage, setCurrentPage] = useState(0);
    const [selectedCourses, setSelectedCourses] = useState([]);
    const selectedCourseIds = useMemo(
        () => selectedCourses.map((item) => item.value),
        [selectedCourses]
    );

    const { data: payments, isLoading } = useGetCoursePayments(selectedCourseIds);

    useEffect(() => {
        if (!preselectedCourseId || !courses?.courseDtos) return;

        const course = courses.courseDtos.find(
            c => c.courseId === preselectedCourseId
        );

        if (!course) return;

        setSelectedCourses([
            {
                value: course.courseId,
                label: course.title
            }
        ]);
    }, [courses, preselectedCourseId]);

    const coursesOptions =
        courses?.courseDtos.map((course) => ({
            id: course.courseId,
            courseName: course.title
        })) || [];
    const courseSelectOptions = useMemo(
        () =>
            coursesOptions.map((course) => ({
                value: course.id,
                label: course.courseName
            })),
        [coursesOptions]
    );

    const courseNameMap = useMemo(() => {
        const map = {};
        coursesOptions.forEach((course) => {
            map[course.id] = course.courseName;
        });
        return map;
    }, [coursesOptions]);

    const handleDetailModal = (row) => {
        setSelectedPayment(row || null);
        setDetailModal(!detailModal);
    };

    const tableData =
        payments?.map((item) => ({
            id: item.id,
            PeymentDate: item.PeymentDate,
            instertDate: item.instertDate,
            PaymentInvoiceNumber: item.PaymentInvoiceNumber,
            Paid: item.Paid,
            accept: item.accept,
            courseId: item.courseId,
            paymentImage: item.paymentImage
        })) || [];

    const totalPayments = tableData.length;
    const acceptedPayments = tableData.filter((item) => item.accept).length;
    const notAcceptedPayments = totalPayments - acceptedPayments;

    const columns = [
        {
            name: "شماره فاکتور",
            selector: (row) => row.PaymentInvoiceNumber,
            sortable: true,
            minWidth: "160px"
        },
        {
            name: "تاریخ پرداخت",
            selector: (row) => row.PeymentDate,
            sortable: true,
            cell: (row) => formatDate(row.PeymentDate)
        },
        {
            name: "تاریخ ثبت",
            selector: (row) => row.instertDate,
            sortable: true,
            cell: (row) => formatDate(row.instertDate)
        },
        {
            name: "مبلغ پرداختی",
            selector: (row) => row.Paid,
            sortable: true,
            cell: (row) => formatPrice(row.Paid)
        },
        {
            name: "وضعیت",
            selector: (row) => row.accept,
            sortable: true,
            center: true,
            cell: (row) =>
                row.accept ? (
                    <Badge color="light-success" pill>
                        <CheckCircle size={13} className="me-1" />
                        تایید شده
                    </Badge>
                ) : (
                    <Badge color="light-danger" pill>
                        <XCircle size={13} className="me-1" />
                        تایید نشده
                    </Badge>
                )
        },
        {
            name: "عملیات",
            allowOverflow: true,
            cell: (row) => (
                <div className="d-flex">
                    <Button.Ripple
                        color="flat-primary"
                        className="btn-icon"
                        onClick={() => handleDetailModal(row)}
                    >
                        <Eye size={15} />
                    </Button.Ripple>
                </div>
            )
        }
    ];

    const handlePagination = (page) => {
        setCurrentPage(page.selected);
    };

    const CustomPagination = () => (
        <ReactPaginate
            previousLabel=""
            nextLabel=""
            forcePage={currentPage}
            onPageChange={(page) => handlePagination(page)}
            pageCount={Math.ceil(tableData.length / 7) || 1}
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
        const keys = array.length
            ? ["PaymentInvoiceNumber", "PeymentDate", "instertDate", "Paid", "accept"]
            : [];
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

        const filename = "course-payments.csv";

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
                            statTitle="تعداد کل پرداخت‌ها"
                            icon={<CreditCard size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{totalPayments}</h3>}
                        />
                    </Col>

                    <Col lg="4" sm="6">
                        <StatsHorizontal
                            color="success"
                            statTitle="پرداخت‌های تایید شده"
                            icon={<CheckCircle size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{acceptedPayments}</h3>}
                        />
                    </Col>

                    <Col lg="4" sm="6">
                        <StatsHorizontal
                            color="danger"
                            statTitle="پرداخت‌های تایید نشده"
                            icon={<XCircle size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{notAcceptedPayments}</h3>}
                        />
                    </Col>
                </Row>
            </div>

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست پرداخت‌ها</CardTitle>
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
                    <Col className="d-flex flex-column mt-1" md="6" sm="12">
                        <Label className="mb-50" for="course-select">
                            انتخاب دوره
                        </Label>
                        <Select
                            id="course-select"
                            isMulti
                            isClearable
                            isRtl
                            placeholder="یک یا چند دوره انتخاب کنید..."
                            noOptionsMessage={() => "دوره‌ای یافت نشد"}
                            className="react-select"
                            classNamePrefix="select"
                            options={courseSelectOptions}
                            value={selectedCourses}
                            onChange={(value) => {
                                setSelectedCourses(value || []);
                                setCurrentPage(0);
                            }}
                        />
                    </Col>
                </Row>

                <div className="react-dataTable">
                    <DataTable
                        noHeader
                        pagination
                        progressPending={isLoading}
                        progressComponent={<div className="my-3">در حال بارگذاری...</div>}
                        noDataComponent={
                            <div className="my-3">
                                {selectedCourseIds.length
                                    ? "پرداختی برای دوره‌های انتخاب‌شده یافت نشد"
                                    : "برای مشاهده پرداخت‌ها، یک یا چند دوره انتخاب کنید"}
                            </div>
                        }
                        columns={columns}
                        paginationPerPage={7}
                        className="react-dataTable"
                        sortIcon={<ChevronDown size={10} />}
                        paginationComponent={CustomPagination}
                        paginationDefaultPage={currentPage + 1}
                        data={tableData}
                    />
                </div>
            </Card>

            <PaymentDetailModal
                open={detailModal}
                handleModal={() => handleDetailModal(null)}
                selectedPayment={selectedPayment}
                courseNameMap={courseNameMap}
            />
        </Fragment>
    );
};

export default CoursePaymentsList;