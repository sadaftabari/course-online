import React, { Fragment, forwardRef, useState } from "react";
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
    DropdownToggle
} from "reactstrap";
import {
    ChevronDown,
    Trash,
    Edit2,
    Calendar,
    CheckCircle,
    XCircle,
    Plus,
    Share,
    Printer,
    FileText,
    Grid,
    File,
    Copy
} from "react-feather";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";

import StatsHorizontal from "../../Global/StatsHorizontal";
import { useCreateTerm } from "../../../utility/hooks/useCreateTerm";
import { useUpdateTerm } from "../../../utility/hooks/useUpdateTerm";
// import { useDeleteCourseTerm } from "../../../utility/hooks/useDeleteCourseTerm";

// ** تبدیل تاریخ ISO به فرمت قابل استفاده در input[type=date]
const toDateInputValue = (isoDate) => {
    if (!isoDate) return "";
    return isoDate.slice(0, 10);
};

// ** فرمت نمایشی تاریخ
const formatDate = (isoDate) => {
    if (!isoDate) return "-";
    const date = new Date(isoDate);
    return date.toLocaleDateString("fa-IR");
};

// ====================================================
// ** Add New Term Modal
// ====================================================
const AddNewTermModal = ({ open, handleModal, handleAddTerm }) => {
    const validationSchema = Yup.object({
        termName: Yup.string().required("نام ترم الزامی است"),
        startDate: Yup.string().required("تاریخ شروع الزامی است"),
        endDate: Yup.string()
            .required("تاریخ پایان الزامی است")
            .test(
                "end-after-start",
                "تاریخ پایان باید بعد از تاریخ شروع باشد",
                function (value) {
                    const { startDate } = this.parent;
                    if (!startDate || !value) return true;
                    return new Date(value) > new Date(startDate);
                }
            )
    });

    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>ساخت ترم جدید</ModalHeader>

            <Formik
                initialValues={{
                    termName: "",
                    startDate: "",
                    endDate: "",
                    expire: false
                }}
                validationSchema={validationSchema}
                onSubmit={handleAddTerm}
            >
                {({ values, setFieldValue }) => (
                    <Form>
                        <ModalBody>
                            <Row className="g-2">
                                <Col md="12">
                                    <Label>نام ترم</Label>
                                    <Field name="termName" as={Input} />
                                    <ErrorMessage name="termName" component="div" className="text-danger mt-1" />
                                </Col>

                                <Col md="6">
                                    <Label>تاریخ شروع</Label>
                                    <Field name="startDate" type="date" as={Input} />
                                    <ErrorMessage name="startDate" component="div" className="text-danger mt-1" />
                                </Col>

                                <Col md="6">
                                    <Label>تاریخ پایان</Label>
                                    <Field name="endDate" type="date" as={Input} />
                                    <ErrorMessage name="endDate" component="div" className="text-danger mt-1" />
                                </Col>

                                
                            </Row>
                        </ModalBody>

                        <ModalFooter>
                            <Button type="button" color="secondary" onClick={handleModal}>
                                انصراف
                            </Button>
                            <Button type="submit" color="primary">
                                ثبت ترم
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};

// ====================================================
// ** Edit Term Modal
// ====================================================
const EditTermModal = ({ open, handleModal, handleEditTerm, selectedTerm }) => {
    const validationSchema = Yup.object({
        termName: Yup.string().required("نام ترم الزامی است"),
        startDate: Yup.string().required("تاریخ شروع الزامی است"),
        endDate: Yup.string()
            .required("تاریخ پایان الزامی است")
            .test(
                "end-after-start",
                "تاریخ پایان باید بعد از تاریخ شروع باشد",
                function (value) {
                    const { startDate } = this.parent;
                    if (!startDate || !value) return true;
                    return new Date(value) > new Date(startDate);
                }
            )
    });

    if (!selectedTerm) return null;

    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>ویرایش ترم</ModalHeader>

            <Formik
                key={selectedTerm.id}
                initialValues={{
                    id: selectedTerm.id,
                    termName: selectedTerm.termName || "",
                    startDate: toDateInputValue(selectedTerm.startDate),
                    endDate: toDateInputValue(selectedTerm.endDate),
                    expire: selectedTerm.expire || false
                }}
                validationSchema={validationSchema}
                onSubmit={handleEditTerm}
            >
                {({ values, setFieldValue }) => (
                    <Form>
                        <ModalBody>
                            <Row className="g-2">
                                <Col md="12">
                                    <Label>نام ترم</Label>
                                    <Field name="termName" as={Input} />
                                    <ErrorMessage name="termName" component="div" className="text-danger mt-1" />
                                </Col>

                                <Col md="6">
                                    <Label>تاریخ شروع</Label>
                                    <Field name="startDate" type="date" as={Input} />
                                    <ErrorMessage name="startDate" component="div" className="text-danger mt-1" />
                                </Col>

                                <Col md="6">
                                    <Label>تاریخ پایان</Label>
                                    <Field name="endDate" type="date" as={Input} />
                                    <ErrorMessage name="endDate" component="div" className="text-danger mt-1" />
                                </Col>

                                <Col md="12" className="mt-2">
                                    <div className="form-check form-switch">
                                        <Input
                                            type="switch"
                                            id="expire-edit"
                                            checked={values.expire}
                                            onChange={(e) => setFieldValue("expire", e.target.checked)}
                                        />
                                        <Label for="expire-edit" className="ms-1">
                                            منقضی شده باشد
                                        </Label>
                                    </div>
                                </Col>
                            </Row>
                        </ModalBody>

                        <ModalFooter>
                            <Button type="button" color="secondary" onClick={handleModal}>
                                انصراف
                            </Button>
                            <Button type="submit" color="primary">
                                ذخیره تغییرات
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};

export const CourseTermsList = ({ data }) => {

    const [modal, setModal] = useState(false);
    const [editModal, setEditModal] = useState(false);
    const [selectedTerm, setSelectedTerm] = useState(null);
    const [currentPage, setCurrentPage] = useState(0);
    const [searchValue, setSearchValue] = useState("");
    const [filteredData, setFilteredData] = useState([]);

    const handleModal = () => setModal(!modal);

    const handleEditModal = (row) => {
        setSelectedTerm(row || null);
        setEditModal(!editModal);
    };

    const { mutate, isPending } = useCreateTerm();
    const { mutate: mutateUpdate, isPending: isUpdatePending } = useUpdateTerm();
    // const { mutate: mutateDelete, isPending: isDeletePending } = useDeleteCourseTerm();

    const handleAddTerm = (values, { resetForm }) => {
        const body = {
            termName: values.termName,
            startDate: values.startDate,
            endDate: values.endDate,
           
        };

        mutate(body, {
            onSuccess: () => {
                resetForm();
                handleModal();
            }
        });
    };

    const handleEditTerm = (values, { resetForm }) => {
        const body = {
            id: values.id,
            termName: values.termName,
            startDate: values.startDate,
            endDate: values.endDate,
            expire: values.expire
        };

        mutateUpdate(body, {
            onSuccess: () => {
                resetForm();
                setEditModal(false);
                setSelectedTerm(null);
            }
        });
    };

    const handleDelete = (id) => {
        if (window.confirm("از حذف این ترم اطمینان دارید؟")) {
            mutateDelete(id);
        }
    };

    const tableData =
        data?.map((item) => ({
            id: item.id,
            termName: item.termName,
            startDate: item.startDate,
            endDate: item.endDate,
            expire: item.expire
        })) || [];

    const finalData = searchValue ? filteredData : tableData;

    // ** آماره‌های بالای صفحه
    const totalTerms = tableData.length;
    const activeTerms = tableData.filter((item) => !item.expire).length;
    const expiredTerms = totalTerms - activeTerms;

    const columns = [
        {
            name: "نام ترم",
            selector: (row) => row.termName,
            sortable: true,
            minWidth: "200px"
        },
        {
            name: "تاریخ شروع",
            selector: (row) => row.startDate,
            sortable: true,
            cell: (row) => formatDate(row.startDate)
        },
        {
            name: "تاریخ پایان",
            selector: (row) => row.endDate,
            sortable: true,
            cell: (row) => formatDate(row.endDate)
        },
        {
            name: "وضعیت",
            selector: (row) => row.expire,
            sortable: true,
            center: true,
            cell: (row) =>
                row.expire ? (
                    <Badge color="light-danger" pill>
                        <XCircle size={13} className="me-1" />
                        منقضی شده
                    </Badge>
                ) : (
                    <Badge color="light-success" pill>
                        <CheckCircle size={13} className="me-1" />
                        فعال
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
                        onClick={() => handleEditModal(row)}
                    >
                        <Edit2 size={15} />
                    </Button.Ripple>
                    
                </div>
            )
        }
    ];

    const handleFilter = (e) => {
        const value = e.target.value.toLowerCase();
        setSearchValue(value);

        if (!value) {
            setFilteredData([]);
            return;
        }

        const updatedData = tableData.filter((item) => {
            const termName = item.termName?.toLowerCase() || "";
            return termName.includes(value);
        });

        setFilteredData(updatedData);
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

        const filename = "course-terms.csv";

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
                            statTitle="تعداد کل ترم‌ها"
                            icon={<Calendar size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{totalTerms}</h3>}
                        />
                    </Col>

                    <Col lg="4" sm="6">
                        <StatsHorizontal
                            color="success"
                            statTitle="ترم‌های فعال"
                            icon={<CheckCircle size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{activeTerms}</h3>}
                        />
                    </Col>

                    <Col lg="4" sm="6">
                        <StatsHorizontal
                            color="danger"
                            statTitle="ترم‌های منقضی شده"
                            icon={<XCircle size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{expiredTerms}</h3>}
                        />
                    </Col>
                </Row>
            </div>

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست ترم‌های دوره</CardTitle>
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

                        <Button className="ms-2" color="primary" onClick={handleModal}>
                            <Plus size={15} />
                            <span className="align-middle ms-50">افزودن ترم</span>
                        </Button>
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

            <AddNewTermModal open={modal} handleModal={handleModal} handleAddTerm={handleAddTerm} />

            <EditTermModal
                open={editModal}
                handleModal={() => handleEditModal(null)}
                handleEditTerm={handleEditTerm}
                selectedTerm={selectedTerm}
            />
        </Fragment>
    );
};

export default CourseTermsList;