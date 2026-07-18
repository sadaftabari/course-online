import React, { Fragment, useState } from "react";
import {
    Col,
    Row,
    Card,
    CardHeader,
    CardTitle,
    Input,
    Label,
    Button,
    UncontrolledButtonDropdown,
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
    Link as LinkIcon,
    Users,
} from "react-feather";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import toast from "react-hot-toast";
import { AddSocialMediaGroupModal } from "./AddSocialMediaGroupModal";
import { UpdateSocialMediaGroupModal } from "./UpdateSocialMediaGroupModal";
import StatsHorizontal from "../../Global/StatsHorizontal";
import { useAddSocialMediaGroup } from "../../../utility/hooks/useAddSocialMediaGroup";
import { useUpdateSocialMediaGroup } from "../../../utility/hooks/useUpdateSocialMediaGroup";

const CourseSocialMediaGroupList = ({ data }) => {
    const [currentPage, setCurrentPage] = useState(0);
    const [searchValue, setSearchValue] = useState("");
    const [filteredData, setFilteredData] = useState([]);
    const [addModal, setAddModal] = useState(false);
    const [updateModal, setUpdateModal] = useState(false);
    const [selectedGroup, setSelectedGroup] = useState(null);

    const { mutate: addSocialMediaGroup } = useAddSocialMediaGroup();
    const { mutate: updateSocialMediaGroup } = useUpdateSocialMediaGroup();

    const handleAddModal = () => {
        setAddModal(!addModal);
    };

    const handleUpdateModal = (row = null) => {
        setSelectedGroup(row);
        setUpdateModal(!updateModal);
    };

    const handleAddSocialMediaGroup = (values, { resetForm }) => {
        addSocialMediaGroup(values, {
            onSuccess: () => {
                resetForm();
                handleAddModal();
                toast.success("گروه با موفقیت اضافه شد");
            },
        });

        resetForm();
        handleAddModal();
    };

    const handleUpdateSocialMediaGroup = (values, { resetForm }) => {
        const payload = {
            id: selectedGroup.id,
            ...values,
        };
        updateSocialMediaGroup(payload, {
            onSuccess: () => {
                resetForm();
                handleUpdateModal();
                toast.success("گروه با موفقیت ویرایش شد");
            },
        });

        resetForm();
        handleUpdateModal();
    };

    const tableData =
        data?.slice().reverse().map((item) => ({
            id: item.id,
            groupName: item.groupName,
            groupLink: item.groupLink,
            courseId: item.courseId,
            courseTitle: item.course?.title || "-",
        })) || [];

    const finalData = searchValue ? filteredData : tableData;

    const totalGroups = tableData.length;

    // ** بررسی معتبر بودن لینک برای باز کردن در تب جدید
    const normalizeLink = (link) => {
        if (!link) return "#";
        if (link.startsWith("http://") || link.startsWith("https://")) {
            return link;
        }
        return `https://${link}`;
    };

    const columns = [
        {
            name: "نام گروه",
            selector: (row) => row.groupName,
            sortable: true,
            minWidth: "200px",
        },
        {
            name: "لینک گروه",
            selector: (row) => row.groupLink,
            sortable: true,
            minWidth: "220px",
            cell: (row) => {
                return (
                    <a
                        href={normalizeLink(row.groupLink)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="d-flex align-items-center text-primary"
                        style={{ textDecoration: "underline" }
                        }
                    >
                        <LinkIcon size={14} className="me-50" />
                        {row.groupLink}
                    </a >
                );
            },
        }, {
            name: "دوره",
            selector: (row) => row.courseTitle,
            sortable: true,
            minWidth: "220px",
            cell: (row) => (
                <div className="d-flex align-items-center">
                    <Users size={14} className="text-muted me-50" />
                    <span>{row.courseTitle}</span>
                </div>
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
            const groupName = item.groupName?.toLowerCase() || "";
            const courseTitle = item.courseTitle?.toLowerCase() || "";
            return groupName.includes(value) || courseTitle.includes(value);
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

        const filename = "social-media-groups.csv";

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
                            statTitle="تعداد کل گروه‌ها"
                            icon={<Users size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{totalGroups}</h3>}
                        />
                    </Col>
                </Row>
            </div>

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست گروه‌های اجتماعی</CardTitle>
                    <div className="d-flex mt-md-0 mt-1">
                        <Button
                            color="primary"
                            className="me-1"
                            onClick={() => handleAddModal()}
                        >
                            <Plus size={15} />
                            <span className="align-middle ms-50">افزودن گروه</span>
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

            <AddSocialMediaGroupModal
                open={addModal}
                handleModal={handleAddModal}
                handleAddSocialMediaGroup={handleAddSocialMediaGroup}
            />

            <UpdateSocialMediaGroupModal
                open={updateModal}
                handleModal={handleUpdateModal}
                handleUpdateSocialMediaGroup={handleUpdateSocialMediaGroup}
                selectedGroup={selectedGroup}
            />
        </Fragment>
    );
};

export default CourseSocialMediaGroupList;