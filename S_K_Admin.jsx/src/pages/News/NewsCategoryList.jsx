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
    Share,
    Printer,
    FileText,
    Grid,
    File,
    Copy,
    Plus,
    List,
    Search as SearchIcon,
} from "react-feather";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import StatsHorizontal from "../Global/StatsHorizontal";
import useNewsCategories from "../../utility/hooks/useNewsCategoriesList";
import { useCreateNewsCategory } from "../../utility/hooks/useCreateNewsCategory";

;

const AddCategoryModal = ({ open, handleModal, handleAddCategory }) => {

    const validationSchema = Yup.object({
        CategoryName: Yup.string().required("عنوان دسته‌بندی الزامی است"),
        GoogleTitle: Yup.string(),
        GoogleDescribe: Yup.string(),
        IconName: Yup.string(),
        IconAddress: Yup.string(),
        Image: Yup.mixed(),
    });

    const initialValues = {
        CategoryName: "",
        GoogleTitle: "",
        GoogleDescribe: "",
        IconName: "",
        IconAddress: "",
        Image: null,
    };

    const onSubmit = (values, { resetForm }) => {
        const formData = new FormData();

        formData.append("CategoryName", values.CategoryName);
        formData.append("GoogleTitle", values.GoogleTitle || "");
        formData.append("GoogleDescribe", values.GoogleDescribe || "");
        formData.append("IconName", values.IconName || "");
        formData.append("IconAddress", values.IconAddress || "");

        if (values.Image) {
            formData.append("Image", values.Image);
        }

        handleAddCategory(formData, {
            onSuccess: () => {
                resetForm();
                handleModal();
            },
        });
    };

    return (
        <Modal
            isOpen={open}
            toggle={handleModal}
            className="modal-lg"
            backdrop="static"
        >
            <ModalHeader toggle={handleModal}>
                افزودن دسته‌بندی جدید
            </ModalHeader>

            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={onSubmit}
            >
                {({ setFieldValue, resetForm }) => (
                    <Form>
                        <ModalBody>
                            <Row className="g-2">

                                {/* CategoryName */}
                                <Col md="12">
                                    <Label>نام دسته‌بندی</Label>
                                    <Field name="CategoryName" as={Input} />
                                    <ErrorMessage name="CategoryName" component="div" className="text-danger" />
                                </Col>

                                {/* GoogleTitle */}
                                <Col md="12">
                                    <Label>عنوان گوگل</Label>
                                    <Field name="GoogleTitle" as={Input} />
                                </Col>

                                {/* GoogleDescribe */}
                                <Col md="12">
                                    <Label>توضیحات گوگل</Label>
                                    <Field name="GoogleDescribe" as={Input} type="textarea" rows="3" />
                                </Col>

                                {/* IconName */}
                                <Col md="12">
                                    <Label>نام آیکون</Label>
                                    <Field name="IconName" as={Input} />
                                </Col>

                                {/* IconAddress */}
                                <Col md="12">
                                    <Label>آدرس آیکون</Label>
                                    <Field name="IconAddress" as={Input} />
                                </Col>

                                {/* Image */}
                                <Col md="12">
                                    <Label>تصویر</Label>
                                    <Input
                                        type="file"
                                        onChange={(e) =>
                                            setFieldValue("Image", e.currentTarget.files[0])
                                        }
                                    />
                                </Col>

                            </Row>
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
                                ثبت دسته‌بندی
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};
export const NewsCategoryList = () => {
    const [currentPage, setCurrentPage] = useState(0);
    const [searchValue, setSearchValue] = useState("");
    const [filteredData, setFilteredData] = useState([]);
    const [addModal, setAddModal] = useState(false);
    const { data } = useNewsCategories();
    const { mutate: addNewsCategory } = useCreateNewsCategory();
    console.log(data);

    const handleAddModal = () => {
        setAddModal(!addModal);
    };

const handleAddCategory = (formData, { resetForm }) => {
    addNewsCategory(formData, {
        onSuccess: () => {
            resetForm?.();
            handleAddModal();
        },
    });
};

   const tableData =
    data?.map((item) => ({
        id: item.id,
        categoryName: item.categoryName,
        googleTitle: item.googleTitle,
        GoogleDescribe: item.GoogleDescribe,
    })) || [];

    const finalData = searchValue ? filteredData : tableData;

    const totalCategories = tableData.length;
    const seoCompleteCategories = useMemo(
        () =>
            tableData.filter((item) => item.googleTitle && item.GoogleDescribe)
                .length,
        [tableData]
    );
    const seoMissingCategories = totalCategories - seoCompleteCategories;

   const columns = [
    {
        name: "نام دسته‌بندی",
        selector: (row) => row.categoryName,
        sortable: true,
        cell: (row) =>
            row.categoryName || (
                <span className="text-muted fst-italic">بدون عنوان</span>
            ),
    },
    {
        name: "عنوان گوگل",
        selector: (row) => row.googleTitle,
        sortable: true,
        cell: (row) =>
            row.googleTitle ? (
                <span title={row.googleTitle}>
                    {row.googleTitle.length > 40
                        ? `${row.googleTitle.slice(0, 40)}...`
                        : row.googleTitle}
                </span>
            ) : (
                <span className="text-muted fst-italic">-</span>
            ),
    },
    {
        name: "توضیحات گوگل",
        selector: (row) => row.GoogleDescribe,
        cell: (row) =>
            row.GoogleDescribe ? (
                <span title={row.GoogleDescribe}>
                    {row.GoogleDescribe.length > 50
                        ? `${row.GoogleDescribe.slice(0, 50)}...`
                        : row.GoogleDescribe}
                </span>
            ) : (
                <span className="text-muted fst-italic">-</span>
            ),
    },
    {
            name: "وضعیت سئو",
            selector: (row) => row.googleTitle && row.GoogleDescribe,
            sortable: true,
            center: true,
            cell: (row) =>
                row.googleTitle && row.GoogleDescribe ? (
                    <Badge color="light-success">تکمیل شده</Badge>
                ) : (
                    <Badge color="light-warning">ناقص</Badge>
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
            const categoryName = item.categoryName?.toLowerCase() || "";
            const googleTitle = item.googleTitle?.toLowerCase() || "";
            const GoogleDescribe = item.GoogleDescribe?.toLowerCase() || "";
            const id = String(item.id || "").toLowerCase();
            return (
                categoryName.includes(value) ||
                googleTitle.includes(value) ||
                GoogleDescribe.includes(value) ||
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

        const filename = "news-categories.csv";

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
                            statTitle="تعداد کل دسته‌بندی‌ها"
                            icon={<List size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{totalCategories}</h3>}
                        />
                    </Col>

                    <Col lg="4" sm="6">
                        <StatsHorizontal
                            color="success"
                            statTitle="دارای اطلاعات سئو"
                            icon={<SearchIcon size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{seoCompleteCategories}</h3>}
                        />
                    </Col>

                    <Col lg="4" sm="6">
                        <StatsHorizontal
                            color="warning"
                            statTitle="فاقد اطلاعات سئو"
                            icon={<FileText size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{seoMissingCategories}</h3>}
                        />
                    </Col>
                </Row>
            </div>

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست دسته‌بندی‌های اخبار</CardTitle>
                    <div className="d-flex mt-md-0 mt-1">
                        <Button
                            color="primary"
                            className="me-1"
                            onClick={() => handleAddModal()}
                        >
                            <Plus size={15} />
                            <span className="align-middle ms-50">افزودن دسته‌بندی</span>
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

            <AddCategoryModal
                open={addModal}
                handleModal={handleAddModal}
                handleAddCategory={handleAddCategory}
            />
        </Fragment>
    );
};

export default NewsCategoryList;