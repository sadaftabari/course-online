import React, { Fragment, useState } from "react";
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
    DropdownMenu,
    DropdownItem,
    DropdownToggle
} from "reactstrap";
import {
    ChevronDown,
    Edit2,
    List,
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
import { useCreateStatus } from "../../../utility/hooks/useCreateStatus";
import { useUpdateStatus } from "../../../utility/hooks/useUpdateStatus";
// import { useDeleteCourseStatus } from "../../../utility/hooks/useDeleteCourseStatus";

// ====================================================
// ** Add New Status Modal
// ====================================================
const AddNewStatusModal = ({ open, handleModal, handleAddStatus }) => {
    const validationSchema = Yup.object({
        statusName: Yup.string().required("نام وضعیت الزامی است"),
        // describe: Yup.string().required("توضیحات الزامی است"),
        // statusNumber: Yup.number()
        //     .typeError("شماره وضعیت باید عدد باشد")
        //     .required("شماره وضعیت الزامی است")
        //     .integer("شماره وضعیت باید عدد صحیح باشد")
    });

    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>ساخت وضعیت جدید</ModalHeader>

            <Formik
                initialValues={{
                    statusName: "",
                    // describe: "",
                    // statusNumber: ""
                }}
                validationSchema={validationSchema}
                onSubmit={handleAddStatus}
            >
                {() => (
                    <Form>
                        <ModalBody>
                            <Row className="g-2">
                                <Col md="12">
                                    <Label>نام وضعیت</Label>
                                    <Field name="statusName" as={Input} />
                                    <ErrorMessage name="statusName" component="div" className="text-danger mt-1" />
                                </Col>

                                {/* <Col md="12">
                                    <Label>توضیحات</Label>
                                    <Field name="describe" as={Input} type="textarea" />
                                    <ErrorMessage name="describe" component="div" className="text-danger mt-1" />
                                </Col>

                                <Col md="6">
                                    <Label>شماره وضعیت</Label>
                                    <Field name="statusNumber" type="number" as={Input} />
                                    <ErrorMessage name="statusNumber" component="div" className="text-danger mt-1" />
                                </Col> */}
                            </Row>
                        </ModalBody>

                        <ModalFooter>
                            <Button type="button" color="secondary" onClick={handleModal}>
                                انصراف
                            </Button>
                            <Button type="submit" color="primary">
                                ثبت وضعیت
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};

// ====================================================
// ** Edit Status Modal
// ====================================================
const EditStatusModal = ({ open, handleModal, handleEditStatus, selectedStatus }) => {
    const validationSchema = Yup.object({
        statusName: Yup.string().required("نام وضعیت الزامی است"),
        // describe: Yup.string().required("توضیحات الزامی است"),
        // statusNumber: Yup.number()
        //     .typeError("شماره وضعیت باید عدد باشد")
        //     .required("شماره وضعیت الزامی است")
        //     .integer("شماره وضعیت باید عدد صحیح باشد")
    });

    if (!selectedStatus) return null;
    

    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>ویرایش وضعیت</ModalHeader>

            <Formik
                key={selectedStatus.id}
                initialValues={{
                    id: selectedStatus.id,
                    statusName: selectedStatus.statusName || "",
                    // describe: selectedStatus.describe || "",
                    // statusNumber: selectedStatus.statusNumber ?? ""
                }}
                validationSchema={validationSchema}
                onSubmit={handleEditStatus}
            >
                {() => (
                    <Form>
                        <ModalBody>
                            <Row className="g-2">
                                <Col md="12">
                                    <Label>نام وضعیت</Label>
                                    <Field name="statusName" as={Input} />
                                    <ErrorMessage name="statusName" component="div" className="text-danger mt-1" />
                                </Col>

                                {/* <Col md="12">
                                    <Label>توضیحات</Label>
                                    <Field name="describe" as={Input} type="textarea" />
                                    <ErrorMessage name="describe" component="div" className="text-danger mt-1" />
                                </Col>

                                <Col md="6">
                                    <Label>شماره وضعیت</Label>
                                    <Field name="statusNumber" type="number" as={Input} />
                                    <ErrorMessage name="statusNumber" component="div" className="text-danger mt-1" />
                                </Col> */}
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

export const CourseStatusesList = ({ data }) => {

    const [modal, setModal] = useState(false);
    const [editModal, setEditModal] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState(null);
    const [currentPage, setCurrentPage] = useState(0);
    const [searchValue, setSearchValue] = useState("");
    const [filteredData, setFilteredData] = useState([]);

    const handleModal = () => setModal(!modal);

    const handleEditModal = (row) => {
        setSelectedStatus(row || null);
        setEditModal(!editModal);
    };

    const { mutate, isPending } = useCreateStatus();
    const { mutate: mutateUpdate, isPending: isUpdatePending } = useUpdateStatus();
    // const { mutate: mutateDelete, isPending: isDeletePending } = useDeleteCourseStatus();

    const handleAddStatus = (values, { resetForm }) => {
        const body = {
            statusName: values.statusName,
            // describe: values.describe,
            // statusNumber: values.statusNumber
        };

        mutate(body, {
            onSuccess: () => {
                resetForm();
                handleModal();
            }
        });
    };

    const handleEditStatus = (values, { resetForm }) => {
        const body = {
            id: values.id,
            statusName: values.statusName,
            // describe: values.describe,
            // statusNumber: values.statusNumber
        };

        mutateUpdate(body, {
            onSuccess: () => {
                resetForm();
                setEditModal(false);
                setSelectedStatus(null);
            }
        });
    };

    const handleDelete = (id) => {
        if (window.confirm("از حذف این وضعیت اطمینان دارید؟")) {
            mutateDelete(id);
        }
    };

    const tableData =
        data?.map((item) => ({
            id: item.id,
            statusName: item.statusName,
            iconAddress: item.iconAddress||"/icons/courseLevelplaceholder.svg" ,
            describe: item.describe,
            statusNumber: item.statusNumber
        })) || [];

    const finalData = searchValue ? filteredData : tableData;

    // ** آماره‌های بالای صفحه
    const totalStatuses = tableData.length;

    const columns = [
       {
    name: "آیکون",
    selector: (row) => row.iconAddress,
    center: true,
    width: "90px",
    cell: (row) => (
        <img
            src={row.iconAddress || "/icons/courseLevelplaceholder.svg"}
            alt={row.statusName}
            style={{ width: 28, height: 28 }}
            onError={(e) => {
                e.target.onerror = null; 
                e.target.src = "/icons/courseLevelplaceholder.svg";
            }}
        />
    )
},
        {
            name: "نام وضعیت",
            selector: (row) => row.statusName,
            sortable: true,
            minWidth: "200px"
        },
        // {
        //     name: "توضیحات",
        //     selector: (row) => row.describe,
        //     sortable: true,
        //     minWidth: "250px",
        //     cell: (row) => row.describe || "-"
        // },
        // {
        //     name: "شماره وضعیت",
        //     selector: (row) => row.statusNumber,
        //     sortable: true,
        //     center: true
        // },
        {
    name: "عملیات",
    width: "80px",     
    right: true,        
    allowOverflow: true,
    button: true,
    cell: (row) => (
        <Button.Ripple
            color="flat-primary"
            className="btn-icon p-0"
            onClick={() => handleEditModal(row)}
        >
            <Edit2 size={15} />
        </Button.Ripple>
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
            const statusName = item.statusName?.toLowerCase() || "";
            const describe = item.describe?.toLowerCase() || "";
            return statusName.includes(value) || describe.includes(value);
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

        const filename = "course-statuses.csv";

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
                            statTitle="تعداد کل وضعیت‌ها"
                            icon={<List size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{totalStatuses}</h3>}
                        />
                    </Col>
                </Row>
            </div>

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست وضعیت‌های دوره</CardTitle>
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
                            <span className="align-middle ms-50">افزودن وضعیت</span>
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

            <AddNewStatusModal open={modal} handleModal={handleModal} handleAddStatus={handleAddStatus} />

            <EditStatusModal
                open={editModal}
                handleModal={() => handleEditModal(null)}
                handleEditStatus={handleEditStatus}
                selectedStatus={selectedStatus}
            />
        </Fragment>
    );
};

export default CourseStatusesList;