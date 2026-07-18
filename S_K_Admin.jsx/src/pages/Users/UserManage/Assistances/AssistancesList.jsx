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
    Progress,
    Badge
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
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
// import AddNewAssistanceModal from "./AddNewAssistanceModal";

// import StatsHorizontal from "../../Global/StatsHorizontal";

// const { mutate: addCourseAssistance, isPending } = useCourseAssistance();


// const AddNewAssistanceModal = ({ open, handleAddModal, handleAddAssistance }) => {
//     const validationSchema = Yup.object({
//         levelName: Yup.string().required("نام سطح الزامی است")
//     });

//     return (
//         <Modal isOpen={addmodal} toggle={handleAddModal} className="modal-lg" backdrop="static">
//             <ModalHeader toggle={handleAddModal}>ساخت منتور جدید</ModalHeader>

//             <Formik
//                 initialValues={{ levelName: "", inputFile: "" }}
//                 validationSchema={validationSchema}
//                 onSubmit={handleAddAssistance}
//             >
//                 {({ setFieldValue }) => (
//                     <Form>
//                         <ModalBody>
//                             <Row className="g-2">
//                                 <Col md="6">
//                                     <Label>آیکون سطح</Label>
//                                     <Input
//                                         type="file"
//                                         onChange={(event) => {
//                                             setFieldValue("inputFile", event.currentTarget.files[0]);
//                                         }}
//                                     />
//                                 </Col>

//                                 <Col md="6">
//                                     <Label>نام سطح</Label>
//                                     <Field name="levelName" as={Input} />
//                                     <ErrorMessage name="levelName" component="div" className="text-danger mt-1" />
//                                 </Col>
//                             </Row>
//                         </ModalBody>

//                         <ModalFooter>
//                             <Button type="button" color="secondary" onClick={handleAddModal}>
//                                 انصراف
//                             </Button>
//                             <Button type="submit" color="primary">
//                                 ثبت سطح
//                             </Button>
//                         </ModalFooter>
//                     </Form>
//                 )}
//             </Formik>
//         </Modal>
//     );
// };

export const AssistancesList = ({ data }) => {

const navigate = useNavigate();
    const [addmodal, setAddModal] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const [searchValue, setSearchValue] = useState("");
    const [filteredData, setFilteredData] = useState([]);

    const handleAddModal = () => setAddModal(!addmodal);
  

    const handleAddAssistance = (values, { resetForm }) => {
        const formData = new FormData();
        console.log("values", values);


        mutate(values, {
            onSuccess: () => {
                resetForm();
                handleAddModal();
            },
        });
    };

    // const handleDelete = (id) => {
    //     if (window.confirm("از حذف این سطح اطمینان دارید؟")) {
    //         // deleteCourseLevel(id);
    //     }
    // };

   

const tableData =
  data?.map((item) => {
    return {
      id: item.id,
      assistanceName: item.assistanceName,
      courseName: item.courseName,
      userId: item.userId,
      courseId: item.courseId,
      inserDate: item.inserDate,
    };
  }) || [];

    const finalData = searchValue ? filteredData : tableData;

 


const columns = [
  {
    name: "نام دستیار",
    selector: (row) => row.assistanceName,
    sortable: true,
    minWidth: "220px",
    cell: (row) => (
      <div>
        <div className="fw-bold">{row.assistanceName || "-"}</div>
        
      </div>
    )
  },
  {
    name: "نام دوره",
    selector: (row) => row.courseName,
    sortable: true,
    minWidth: "260px"
  },

  {
    name: "تاریخ ثبت",
    selector: (row) => row.inserDate,
    sortable: true,
    minWidth: "170px",
    cell: (row) =>
      row.inserDate
        ? new Date(row.inserDate).toLocaleDateString("fa-IR")
        : "-"
  },
  {
    name: "عملیات",
    allowOverflow: true,
    minWidth: "180px",
    cell: (row) => (
      <Button.Ripple
        color="primary"
        size="sm"
        onClick={() => navigate(`/AssistanceWorks/${row.id}`)}
      >
        <FileText size={15} className="me-50" />
        وظایف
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
    const assistanceName = item.assistanceName?.toLowerCase() || "";
    const courseName = item.courseName?.toLowerCase() || "";
    const userId = String(item.userId || "");
    const courseId = String(item.courseId || "");

    return (
      assistanceName.includes(value) ||
      courseName.includes(value) ||
      userId.includes(value) ||
      courseId.includes(value)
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
            {/* <div className="app-user-list">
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
            </div> */}

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست منتورها</CardTitle>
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

{/* <AddNewAssistanceModal
    open={addModal}
    handleAddModal={handleAddModal}
    handleAddAssistance={handleAddAssistance}
    courses={courses}
    assistances={assistances}
/>       */}


  </Fragment>
    );
};

export default AssistancesList;