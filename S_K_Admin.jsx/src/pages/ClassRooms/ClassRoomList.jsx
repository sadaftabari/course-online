import React, { Fragment, useState } from "react";
import {
    Col,
    Row,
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
    UncontrolledButtonDropdown,
    DropdownMenu,
    DropdownItem,
    DropdownToggle,
    Badge,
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
    Home,
    Layers,
} from "react-feather";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import toast from "react-hot-toast";
import StatsHorizontal from "../Global/StatsHorizontal";
import UpdateClassRoomModal from "./UpdateClassRoomModal";
import AddClassRoomModal from "./AddClassRoomModal";
import { useAddClassRoom } from "../../utility/hooks/useAddClassRoom";
import { useUpdateClassRoom } from "../../utility/hooks/useUpdateClassRoom";
export const ClassRoomList = ({ data }) => {
    const [currentPage, setCurrentPage] = useState(0);
    const [searchValue, setSearchValue] = useState("");
    const [filteredData, setFilteredData] = useState([]);
    const [addModal, setAddModal] = useState(false);
    const [updateModal, setUpdateModal] = useState(false);
    const [selectedClassRoom, setSelectedClassRoom] = useState(null);

    const { mutate: addClassRoom } = useAddClassRoom();
    const { mutate: updateClassRoom } = useUpdateClassRoom();

    const handleAddModal = () => {
        setAddModal(!addModal);
    };

    const handleUpdateModal = (row = null) => {
        setSelectedClassRoom(row);
        setUpdateModal(!updateModal);
    };

    const handleAddClassRoom = (values, { resetForm }) => {

        
        addClassRoom(values, {
            onSuccess: () => {
                resetForm();
                handleAddModal();
                toast.success("کلاس با موفقیت اضافه شد");
            },
        });

      
    };

    const handleUpdateClassRoom = (values, { resetForm }) => {
        const payload = {
            id: selectedClassRoom.id,
            ...values,
        };
        updateClassRoom(payload, {
            onSuccess: () => {
                resetForm();
                handleUpdateModal();
                toast.success("کلاس با موفقیت ویرایش شد");
            },
        });

        resetForm();
        handleUpdateModal();
    };

    const tableData =
        data?.slice().reverse().map((item) => ({
            id: item.id,
            classRoomName: item.classRoomName,
            capacity: item.capacity,
            buildingId: item.buildingId,
            buildingName: item.building?.buildingName || "-",
            buildingActive: item.building?.active,
        })) || [];

    const finalData = searchValue ? filteredData : tableData;

    const totalClassRooms = tableData.length;

    const columns = [
        {
            name: "نام کلاس",
            selector: (row) => row.classRoomName,
            sortable: true,
            minWidth: "200px",
        },
        {
            name: "ظرفیت",
            selector: (row) => row.capacity,
            sortable: true,
            width: "110px",
        },
        {
            name: "ساختمان",
            selector: (row) => row.buildingName,
            sortable: true,
            minWidth: "220px",
            cell: (row) => (
                <div className="d-flex align-items-center">
                    <Home size={14} className="text-muted me-50" />
                    <span>{row.buildingName}</span>
                </div>
            ),
        },
        {
            name: "وضعیت ساختمان",
            selector: (row) => row.buildingActive,
            sortable: true,
            width: "150px",
            cell: (row) => (
                <Badge color={row.buildingActive ? "light-success" : "light-secondary"} pill>
                    {row.buildingActive ? "فعال" : "غیرفعال"}
                </Badge>
            ),
        },
        {
            name: "عملیات",
            allowOverflow: true,
            minWidth: "120px",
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
            const classRoomName = item.classRoomName?.toLowerCase() || "";
            const buildingName = item.buildingName?.toLowerCase() || "";
            return classRoomName.includes(value) || buildingName.includes(value);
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

        const filename = "classroom-list.csv";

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
                            statTitle="تعداد کل کلاس‌ها"
                            icon={<Layers size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{totalClassRooms}</h3>}
                        />
                    </Col>
                </Row>
            </div>

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست کلاس‌ها</CardTitle>
                    <div className="d-flex mt-md-0 mt-1">
                        <Button
                            color="primary"
                            className="me-1"
                            onClick={() => handleAddModal()}
                        >
                            <Plus size={15} />
                            <span className="align-middle ms-50">افزودن کلاس</span>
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

            <AddClassRoomModal
                open={addModal}
                handleModal={handleAddModal}
                handleAddClassRoom={handleAddClassRoom}              
            />

            <UpdateClassRoomModal
                open={updateModal}
                handleModal={handleUpdateModal}
                handleUpdateClassRoom={handleUpdateClassRoom}
                selectedClassRoom={selectedClassRoom}
              
            />
        </Fragment>
    );
};

export default ClassRoomList;