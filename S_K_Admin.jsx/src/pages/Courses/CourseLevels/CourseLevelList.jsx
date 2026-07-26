import React, { Fragment, forwardRef, useState, useMemo } from "react";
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
    Progress
} from "reactstrap";
import {
    ChevronDown,
    Trash,
    Layers,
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
import useCourseLevels from "../../../utility/hooks/useCourseLevels";
import useCourseList from "../../../utility/hooks/useCourseList";
import { useCreateCourseLevel } from "../../../utility/hooks/useCreateCourseLevel";

// ====================================================
// ** Add New Level Modal
// ====================================================
const AddNewLevelModal = ({ open, handleModal, handleAddLevel }) => {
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

export const CourseLevelList = ({ data }) => {

    // ⚠️ اگه می‌خوای درصد دقیق باشه باید همه‌ی دوره‌ها رو بگیری نه فقط یک صفحه
    const { data: courses } = useCourseList({ pageNumber: 1, RowsOfPage: 1000 });

    const [modal, setModal] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const [searchValue, setSearchValue] = useState("");
    const [filteredData, setFilteredData] = useState([]);

    const handleModal = () => setModal(!modal);
    const { mutate, isPending } = useCreateCourseLevel();

    const handleAddLevel = (values, { resetForm }) => {
        const formData = new FormData();
        console.log("values", values);


        mutate(values, {
            onSuccess: () => {
                resetForm();
                handleModal();
            },
        });
    };

    const handleDelete = (id) => {
        if (window.confirm("از حذف این سطح اطمینان دارید؟")) {
          
        }
    };

    // ** تعداد کل دوره‌ها (مبنای درصد)
    const totalCoursesCount = courses?.totalCount || courses?.courseDtos?.length || 0;

    // ** شمارش تعداد دوره به ازای هر courseLvlId
    const courseCountByLevel = useMemo(() => {
        const map = {};
        courses?.courseDtos?.forEach((course) => {
            const lvl = course.courseLvlId;
            map[lvl] = (map[lvl] || 0) + 1;
        });
        return map;
    }, [courses]);

    const tableData =
        data?.map((item) => {
            const courseCount = courseCountByLevel[item.id] || 0;
            const percentage = totalCoursesCount
                ? Math.round((courseCount / totalCoursesCount) * 100)
                : 0;

            return {
                id: item.id,
                levelName: item.levelName,
                iconAddress: item.iconAddress,
                courseCount,
                percentage
            };
        }) || [];

    const finalData = searchValue ? filteredData : tableData;

    // ** آماره‌های بالای صفحه
    const totalLevels = tableData.length;
    const levelsWithIcon = tableData.filter(
        (item) => item.iconAddress && item.iconAddress !== "test"
    ).length;
    const levelsWithoutIcon = totalLevels - levelsWithIcon;

    const columns = [
        {
            name: "آیکون",
            cell: (row) => (
                <img
                    src={row.iconAddress}
                    alt={row.levelName}
                    width={40}
                    height={40}
                    style={{ objectFit: "contain" }}
                    onError={(e) => {
                        e.target.src = "/icons/courseLevelplaceholder.svg";
                    }}
                />
            )
        },
        {
            name: "نام سطح",
            selector: (row) => row.levelName,
            sortable: true
        },
        {
            name: "شناسه",
            selector: (row) => row.id,
            sortable: true
        },
        {
            name: "تعداد دوره",
            selector: (row) => row.courseCount,
            sortable: true,
            center: true
        },
        {
            name: "درصد از کل دوره‌ها",
            selector: (row) => row.percentage,
            sortable: true,
            minWidth: "180px",
            cell: (row) => (
                <div className="d-flex align-items-center w-100">
                    <Progress
                        value={row.percentage}
                        color={
                            row.percentage >= 50
                                ? "success"
                                : row.percentage >= 20
                                    ? "warning"
                                    : "danger"
                        }
                        style={{ height: "8px", flex: 1 }}
                    />
                    <span className="ms-1" style={{ minWidth: "35px" }}>
                        {row.percentage}%
                    </span>
                </div>
            )
        },
        // {
        //     name: "عملیات",
        //     allowOverflow: true,
        //     cell: (row) => (
        //         <Button.Ripple
        //             color="flat-danger"
        //             className="btn-icon"
        //             onClick={() => handleDelete(row.id)}
        //         >
        //             <Trash size={15} />
        //         </Button.Ripple>
        //     )
        // }
    ];

    const handleFilter = (e) => {
        const value = e.target.value.toLowerCase();
        setSearchValue(value);

        if (!value) {
            setFilteredData([]);
            return;
        }

        const updatedData = tableData.filter((item) => {
            const levelName = item.levelName?.toLowerCase() || "";
            const id = String(item.id || "");
            return levelName.includes(value) || id.includes(value);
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

        const filename = "course-levels.csv";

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
                            statTitle="تعداد کل سطوح"
                            icon={<Layers size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{totalLevels}</h3>}
                        />
                    </Col>


                </Row>
            </div>

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست سطوح دوره</CardTitle>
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
                            <span className="align-middle ms-50">افزودن سطح</span>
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

            <AddNewLevelModal open={modal} handleModal={handleModal} handleAddLevel={handleAddLevel} />
        </Fragment>
    );
};

export default CourseLevelList;