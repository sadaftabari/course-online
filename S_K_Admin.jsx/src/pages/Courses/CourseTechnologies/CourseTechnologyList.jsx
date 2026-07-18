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
    DropdownToggle,
} from "reactstrap";
import {
    ChevronDown,
    Share,
    Printer,
    FileText,
    Grid,
    File,
    Copy,
    Plus,
    Edit,
    Cpu,
    Image as ImageIcon,
} from "react-feather";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import * as Yup from "yup";
import StatsHorizontal from "../../Global/StatsHorizontal";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { useCreateTechnology } from "../../../utility/hooks/useCreateTechnology";
import { useUpdateTechnology } from "../../../utility/hooks/useUpdateTechnology";
import toast from "react-hot-toast";



const TechFormFields = ({ setFieldValue, values }) => {
    const handleIconChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            const previewUrl = URL.createObjectURL(file);
            setFieldValue("iconFile", file);
            setFieldValue("iconAddress", previewUrl);
        }
    };

    return (
        <Row className="g-2">
            <Col md="12" className="d-flex flex-column align-items-center">
                <div
                    className="d-flex align-items-center justify-content-center border rounded mb-1"
                    style={{ width: "90px", height: "90px", overflow: "hidden" }}
                >
                    {values.iconAddress ? (
                        <img
                            src={values.iconAddress}
                            alt="icon-preview"
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                    ) : (
                        <ImageIcon size={30} className="text-muted" />
                    )}
                </div>

                <Label for="iconAddress" className="btn btn-outline-primary btn-sm">
                    انتخاب آیکون
                </Label>
                <Input
                    id="iconAddress"
                    type="file"
                    accept="image/*"
                    className="d-none"
                    onChange={handleIconChange}
                />
            </Col>

            <Col md="12" className="mt-1">
                <Label>نام تکنولوژی</Label>
                <Field
                    name="techName"
                    as={Input}
                    type="text"
                    placeholder="نام تکنولوژی را وارد کنید"
                />
                <ErrorMessage
                    name="techName"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>

            <Col md="12" className="mt-1">
                <Label>توضیحات</Label>
                <Field
                    name="describe"
                    as={Input}
                    type="textarea"
                    rows="4"
                    placeholder="توضیحات تکنولوژی را وارد کنید"
                />
                <ErrorMessage
                    name="describe"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>
        </Row>
    );
};

const validationSchema = Yup.object({
    techName: Yup.string().required("نام تکنولوژی الزامی است"),
    describe: Yup.string().required("توضیحات الزامی است"),
});

const AddTechModal = ({ open, handleModal, handleAddTech }) => {
    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>افزودن تکنولوژی جدید</ModalHeader>
            <Formik
                initialValues={{
                    techName: "",
                    describe: "",
                    iconAddress: "",
                    iconFile: null,
                }}
                validationSchema={validationSchema}
                onSubmit={handleAddTech}
            >
                {({ setFieldValue, values, resetForm }) => (
                    <Form>
                        <ModalBody>
                            <TechFormFields setFieldValue={setFieldValue} values={values} />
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
                                ثبت تکنولوژی
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};

const UpdateTechModal = ({ open, handleModal, handleUpdateTech, selectedTech }) => {
    if (!selectedTech) return null;

    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>ویرایش تکنولوژی</ModalHeader>
            <Formik
                enableReinitialize
                initialValues={{
                    id: selectedTech.id,
                    techName: selectedTech.techName || "",
                    describe: selectedTech.describe || "",
                    iconAddress: selectedTech.iconAddress || "",
                    iconFile: null,
                }}
                validationSchema={validationSchema}
                onSubmit={handleUpdateTech}
            >
                {({ setFieldValue, values, resetForm }) => (
                    <Form>
                        <ModalBody>
                            <TechFormFields setFieldValue={setFieldValue} values={values} />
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

export const CourseTechnologyList = ({ data }) => {
    const [currentPage, setCurrentPage] = useState(0);
    const [searchValue, setSearchValue] = useState("");
    const [filteredData, setFilteredData] = useState([]);

    const [addModal, setAddModal] = useState(false);
    const [updateModal, setUpdateModal] = useState(false);
    const [selectedTech, setSelectedTech] = useState(null);
    const { mutate: addTech, isPending } = useCreateTechnology();
    const { mutate: updateTech } = useUpdateTechnology();

    const handleAddModal = () => {
        setAddModal(!addModal);
    };

    const handleUpdateModal = (row = null) => {
        setSelectedTech(row);
        setUpdateModal(!updateModal);
    };

    const handleAddTech = (values, { resetForm }) => {
        addTech(values, {
            onSuccess: () => {
                resetForm();
                handleAddModal();
                toast.success("تکنولوژی با موفقیت اضافه شد")
            },
        });

        resetForm();
        handleAddModal();
    };

    const handleUpdateTech = (values, { resetForm }) => {
        const data = {
        id: selectedTech.id,
        ...values,
    };
        updateTech(data, {
            onSuccess: () => {
                resetForm();
                handleUpdateModal();
                toast.success("تکنولوژی با موفقیت ادیت شد")
            },
        });

        resetForm();
        handleUpdateModal();
    };

    const tableData =
        data?.map((item) => ({
            id: item.id,
            iconAddress: item.iconAddress,
            techName: item.techName,
            describe: item.describe,
        })) || [];

    const finalData = searchValue ? filteredData : tableData;

    const totalTechs = tableData.length;

    const columns = [
        {
            name: "آیکون",
            selector: (row) => row.iconAddress,
            sortable: false,
            width: "90px",
            cell: (row) => (
                <div
                    className="d-flex align-items-center justify-content-center border rounded"
                    style={{ width: "40px", height: "40px", overflow: "hidden" }}
                >
                    {row.iconAddress ? (
                        <img
                            src={row.iconAddress}
                            alt={row.techName}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                    ) : (
                        <ImageIcon size={18} className="text-muted" />
                    )}
                </div>
            ),
        },
        {
            name: "نام تکنولوژی",
            selector: (row) => row.techName,
            sortable: true,
            minWidth: "180px",
        },
        {
            name: "توضیحات",
            selector: (row) => row.describe,
            sortable: false,
            minWidth: "300px",
            cell: (row) =>
                row.describe ? (
                    <span title={row.describe}>
                        {row.describe.length > 60
                            ? `${row.describe.slice(0, 60)}...`
                            : row.describe}
                    </span>
                ) : (
                    <span className="text-muted fst-italic">-</span>
                ),
        },
        {
            name: "عملیات",
            allowOverflow: true,
            minWidth: "100px",
            cell: (row) => (
                <div className="d-flex">
                    <Button.Ripple
                        color="flat-primary"
                        className="btn-icon"
                        title="ویرایش"
                        onClick={() => handleUpdateModal(row)}
                    >
                        <Edit size={15} />
                    </Button.Ripple>
                </div>
            ),
        },
    ];

    const handleFilter = (e) => {
        const value = e.target.value.toLowerCase();
        setSearchValue(value);

        if (!value) {
            setFilteredData([]);
            return;
        }

        const updatedData = tableData.filter((item) => {
            const techName = item.techName?.toLowerCase() || "";
            const describe = item.describe?.toLowerCase() || "";
            const id = String(item.id || "").toLowerCase();
            return (
                techName.includes(value) ||
                describe.includes(value) ||
                id.includes(value)
            );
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

        const filename = "tech-list.csv";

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
                    <Col lg="12" sm="12">
                        <StatsHorizontal
                            color="primary"
                            statTitle="تعداد کل تکنولوژی‌ها"
                            icon={<Cpu size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{totalTechs}</h3>}
                        />
                    </Col>
                </Row>
            </div>

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست تکنولوژی‌ها</CardTitle>
                    <div className="d-flex mt-md-0 mt-1">
                        <Button
                            color="primary"
                            className="me-1"
                            onClick={() => handleAddModal()}
                        >
                            <Plus size={15} />
                            <span className="align-middle ms-50">افزودن تکنولوژی</span>
                        </Button>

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

            <AddTechModal
                open={addModal}
                handleModal={handleAddModal}
                handleAddTech={handleAddTech}
            />

            <UpdateTechModal
                open={updateModal}
                handleModal={handleUpdateModal}
                handleUpdateTech={handleUpdateTech}
                selectedTech={selectedTech}
            />
        </Fragment>
    );
};

export default CourseTechnologyList;