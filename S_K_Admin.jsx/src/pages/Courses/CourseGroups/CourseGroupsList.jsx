import React, { Fragment, forwardRef, useState, useEffect, useMemo, useRef } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import {
    ChevronDown,
    Share,
    Printer,
    FileText,
    File,
    Grid,
    Copy,
    Plus,
    MoreVertical,
    Archive,
    Trash,
    Edit,
    Eye
} from "react-feather";

import {
    Row,
    Col,
    Card,
    CardBody,
    Modal,
    Input,
    Label,
    Button,
    CardTitle,
    ModalBody,
    ModalHeader,
    ModalFooter,
    CardHeader,
    DropdownMenu,
    DropdownItem,
    DropdownToggle,
    UncontrolledButtonDropdown,
    UncontrolledDropdown
} from "reactstrap";

import useCourseGroups from "../../../utility/hooks/useCourseGroups";
import useCourseList from "../../../utility/hooks/useCourseList";
import CourseGroupDetailsModal from "./CourseGroupDetailsModal";
import { useCreateCourseGroup } from "../../../utility/hooks/useCreateCourseGroup";

// ====================================================
// ** Add New Group Modal
// ====================================================
const AddNewGroupModal = ({ open, handleModal, handleAddGroup }) => {
const { data: coursesData } = useCourseList({ pageNumber: 1, RowsOfPage: 1000 });
    const validationSchema = Yup.object({
        groupName: Yup.string().required("نام گروه الزامی است"),
        CourseId: Yup.string().required("انتخاب دوره الزامی است"),
        groupCapacity: Yup.number()
            .typeError("ظرفیت باید عدد باشد")
            .required("ظرفیت الزامی است"),
    });

    return (
        <Modal
            isOpen={open}
            toggle={handleModal}
            className="modal-lg"
            backdrop="static"
        >
            <ModalHeader toggle={handleModal}>
                ساخت گروه جدید
            </ModalHeader>

            <Formik
                initialValues={{
                    groupName: "",
                    CourseId: "",
                    groupCapacity: "",
                }}
                validationSchema={validationSchema}
                onSubmit={handleAddGroup}
            >
                <Form>
                    <ModalBody>
                        <Row className="g-2">

                            <Col md="12">
                                <Label>نام گروه</Label>
                                <Field name="groupName" as={Input} />
                                <ErrorMessage
                                    name="groupName"
                                    component="div"
                                    className="text-danger mt-1"
                                />
                            </Col>

                            <Col md="12">
                                <Label>دوره</Label>

                                <Field name="CourseId" as={Input} type="select">
                                    <option value="">انتخاب دوره</option>

                                    {coursesData?.courseDtos?.map((course) => (
                                        <option
                                            key={course.courseId}
                                            value={course.courseId}
                                        >
                                            {course.title}
                                        </option>
                                    ))}
                                </Field>

                                <ErrorMessage
                                    name="CourseId"
                                    component="div"
                                    className="text-danger mt-1"
                                />
                            </Col>

                            <Col md="12">
                                <Label>ظرفیت گروه</Label>

                                <Field
                                    name="groupCapacity"
                                    as={Input}
                                    type="number"
                                />

                                <ErrorMessage
                                    name="groupCapacity"
                                    component="div"
                                    className="text-danger mt-1"
                                />
                            </Col>

                        </Row>
                    </ModalBody>

                    <ModalFooter>
                        <Button
                            color="secondary"
                            type="button"
                            onClick={handleModal}
                        >
                            انصراف
                        </Button>

                        <Button color="primary" type="submit">
                            ثبت گروه
                        </Button>
                    </ModalFooter>
                </Form>
            </Formik>
        </Modal>
    );
};

// ** Bootstrap Checkbox
const BootstrapCheckbox = forwardRef((props, ref) => (
    <div className="form-check">
        <Input type="checkbox" ref={ref} {...props} />
    </div>
));

const CourseGroupTable = () => {
    const [modal, setModal] = useState(false);

    // ** Server-side pagination & search states
    const [pageNumber, setPageNumber] = useState(1);        
    const [rowsOfPage, setRowsOfPage] = useState(7);
    const [searchValue, setSearchValue] = useState("");        
    const [debouncedQuery, setDebouncedQuery] = useState("");   

    const debounceRef = useRef(null);

    const [open, setOpen] = useState(false);
    const [selectedGroup, setSelectedGroup] = useState(null);

    const handleOpen = (group) => {
        setSelectedGroup(group);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setSelectedGroup(null);
    };
    const navigate = useNavigate();

    // ** Debounce کردن سرچ
    useEffect(() => {
        if (debounceRef.current) clearTimeout(debounceRef.current);

        debounceRef.current = setTimeout(() => {
            setDebouncedQuery(searchValue);
            setPageNumber(1); // ** با هر سرچ جدید برگرد صفحه اول
        }, 500);

        return () => clearTimeout(debounceRef.current);
    }, [searchValue]);

    // ** گرفتن دیتا از سرور
    const { data: apiData, isLoading, isFetching } = useCourseGroups({
        pageNumber,
        rowsOfPage,
        query: debouncedQuery || undefined,
    });

    const columns = [
        {
            name: "آیکون",
            cell: (row) => (
                <img
                    src={row.iconAddress}
                    alt={row.groupName}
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
            name: "نام گروه",
            selector: (row) => row.groupName,
            sortable: true
        },
        {
            name: "دوره",
            selector: (row) => row.courseName,
            sortable: true
        },
        {
            name: "مدرس",
            selector: (row) => row.teacherName,
            sortable: true
        },
        {
            name: "ظرفیت",
            selector: (row) => row.groupCapacity,
            sortable: true
        },
{
  name: "عملیات",
  allowOverflow: true,
  center: true,
  cell: (row) => (
    <Button
      color="flat-primary"
      className="btn-icon"
      onClick={() => handleOpen(row)}
    >
      <Eye size={16} />
    </Button>
  )
}
    ];

    // ** نکته: اگه ساختار پاسخ API فرق داره (اسم آرایه یا فیلد totalCount)
    // ** فقط همین خطوط زیر رو اصلاح کن
    const rawGroups = apiData?.courseGroupDtos ?? [];

    const tableData = useMemo(() => (
        rawGroups?.slice().reverse().map((group) => ({
            id: group.id,
            groupName: group.groupName,
            iconAddress: group.iconAddress,
            courseName: group.courseName || group.course?.title,
            teacherName: group.teacherName,
            groupCapacity: group.groupCapacity,
            courseId: group.CourseId,
            teacherId: group.TeacherId
        })) || []
    ), [rawGroups]);

    const totalCount = apiData?.totalCount ?? tableData.length;

    const handleModal = () => setModal(!modal);
    const { mutate, isPending } = useCreateCourseGroup();

    const handleAddGroup = (values, { resetForm }) => {
        mutate(values, {
            onSuccess: () => {
                resetForm();
                handleModal();
            },
        });
    };

    const handleDelete = (id) => {
        if (window.confirm("از حذف این گروه اطمینان دارید؟")) {
            // deleteCourseGroup(id);
        }
    };

    const handleFilter = (e) => {
        setSearchValue(e.target.value);
    };

    const handlePagination = (page) => {
        setPageNumber(page.selected + 1);
    };

    const pageCount = Math.ceil((totalCount || 0) / rowsOfPage) || 1;

    const CustomPagination = () => (
        <ReactPaginate
            previousLabel=""
            nextLabel=""
            forcePage={pageNumber - 1}
            onPageChange={handlePagination}
            pageCount={pageCount}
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

    // ** Converts table to CSV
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

        const filename = "course-groups.csv";

        if (!csv.match(/^data:text\/csv/i)) {
            csv = `data:text/csv;charset=utf-8,${csv}`;
        }

        link.setAttribute("href", encodeURI(csv));
        link.setAttribute("download", filename);
        link.click();
    }

    return (
        <Fragment>
            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست گروه‌های دوره</CardTitle>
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
                            <span className="align-middle ms-50">افزودن گروه</span>
                        </Button>
                    </div>
                </CardHeader>

                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-end mt-1" md="6" sm="12">
                        <Label className="me-1" for="search-input">
                            Search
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

                <div className="react-dataTable react-dataTable-selectable-rows">
                    <DataTable
                        noHeader
                        pagination
                        paginationServer
                        selectableRows
                        columns={columns}
                        paginationPerPage={rowsOfPage}
                        progressPending={isLoading || isFetching}
                        className="react-dataTable"
                        sortIcon={<ChevronDown size={10} />}
                        paginationComponent={CustomPagination}
                        paginationDefaultPage={pageNumber}
                        selectableRowsComponent={BootstrapCheckbox}
                        data={tableData}
                    />
                </div>
            </Card>
            <AddNewGroupModal open={modal} handleModal={handleModal} handleAddGroup={handleAddGroup} />
            <CourseGroupDetailsModal
                open={open}
                onClose={handleClose}
                selectedGroup={selectedGroup}
            />
        </Fragment>
    );
};

export default CourseGroupTable;