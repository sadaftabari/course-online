import React, { Fragment, forwardRef, useState, useMemo, useEffect } from "react";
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
    Badge,
    Alert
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
    Copy,
    Users,
    Eye
} from "react-feather";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import { useNavigate } from "react-router-dom";
import StatsHorizontal from "../../Global/StatsHorizontal";
import useCourseLevels from "../../../utility/hooks/useCourseLevels";
import useCourseList from "../../../utility/hooks/useCourseList";
import { useUserManagement } from "../../../utility/hooks/useUserManagement";
import ComponentSpinner from "../../../@core/components/spinner/Loading-spinner";

// ====================================================
// ** Add New Level Modal
// ====================================================

const darkStyles = {
  table: {
    style: {
      backgroundColor: "#283046",
    },
  },

  headRow: {
    style: {
      backgroundColor: "#161D31",
      color: "#fff",
    },
  },

  headCells: {
    style: {
      color: "#fff",
    },
  },

  rows: {
    style: {
      backgroundColor: "#283046",
      color: "#fff",
    },
    highlightOnHoverStyle: {
      backgroundColor: "#161D31",
    },
  },

  cells: {
    style: {
      color: "#fff",
    },
  },

  pagination: {
    style: {
      backgroundColor: "#283046",
      color: "#fff",
    },
  },
};


export const UserList = () => {
const [isDark, setIsDark] = useState(
  document.body.classList.contains("dark-layout")
);

useEffect(() => {
  const observer = new MutationObserver(() => {
    setIsDark(document.body.classList.contains("dark-layout"));
  });

  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });

  return () => observer.disconnect();
}, []);

    const [modal, setModal] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
        const [searchInput, setSearchInput] = useState("");

    const [searchValue, setSearchValue] = useState("");
    const [filters, setFilters] = useState({
        PageNumber: 1,
        RowsOfPage: 10,
        Query: "",
        IsActiveUser: "",
        IsDeletedUser: "",
        roleId: "",
        SortingCol: "",
        SortType: ""
    });

  const navigate = useNavigate();
    useEffect(() => {
        const timer = setTimeout(() => {
            setFilters((prev) => ({
                ...prev,
                Query: searchInput,
                PageNumber: 1
            }));
        }, 450);

        return () => clearTimeout(timer);
    }, [searchInput]);

   const buildFilters = (filters) => {
        const cleaned = {};
        Object.keys(filters).forEach((key) => {
            const value = filters[key];
            if (value !== "" && value !== null && value !== undefined) {
                cleaned[key] = value;
            }
        });
        return cleaned;
    };

     const { data: users, isLoading, isFetching, isError } = useUserManagement(
        buildFilters(filters)
    );


    const handleModal = () => setModal(!modal);


    const handleDelete = (id) => {
        if (window.confirm("از حذف این سطح اطمینان دارید؟")) {
            // deleteCourseLevel(id);
        }
    };



    const tableData =
        users?.listUser?.slice().reverse().map((item) => ({
            id: item.id,
            fName: item.fName,
            lName: item.lName,
            userName: item.userName,
            gmail: item.gmail,
            phoneNumber: item.phoneNumber,
            active: item.active,
            isDelete: item.isDelete,
            roles: item.roles,
            profileCompletionPercentage: item.profileCompletionPercentage,
            pictureAddress: item.pictureAddress || item.currentPictureAddress,
        })) ?? [];

    const finalData = tableData;
    const totalLevels = tableData.length;
    const levelsWithIcon = tableData.filter(
        (item) => item.iconAddress && item.iconAddress !== "test"
    ).length;
    const levelsWithoutIcon = totalLevels - levelsWithIcon;

    const columns = [
        {
            name: "تصویر",
            width: "90px",
            cell: (row) => (
                <img
                    src={row.pictureAddress || "/images/avatar-placeholder.png"}
                    alt={`${row.fName || ""} ${row.lName || ""}`}
                    width={40}
                    height={40}
                    className="rounded-circle"
                />
            )
        },
{
    name: "نام کاربری",
    selector: row => {
        const fullName = `${row.fName || ""} ${row.lName || ""}`.trim();

        return fullName || "بدون نام";
    },
    sortable: true
},
        {
            name: "نام کاربری",
            selector: row => row.userName,
            sortable: true
        },
        {
            name: "ایمیل",
            selector: row => row.gmail,
            sortable: true
        },
        {
            name: "موبایل",
            selector: row => row.phoneNumber
        },
        {
            name: "نقش ها",
            minWidth: "220px",
            cell: (row) => (
                <div className="d-flex flex-wrap gap-25">
                    {row.roles?.map(role => (
                        <Badge
                            key={role}
                            color="light-primary"
                        >
                            {role}
                        </Badge>
                    ))}
                </div>
            )
        },
        {
            name: "وضعیت",
            width: "120px",
            cell: (row) => (
                <Badge color={row.active ? "light-success" : "light-danger"}>
                    {row.active ? "فعال" : "غیرفعال"}
                </Badge>
            )
        },
  {
    name: "تکمیل پروفایل",
    minWidth: "200px",
    cell: (row) => {
        const completion = 100 - (row.profileCompletionPercentage || 0);

        return (
            <div className="w-100 d-flex align-items-center">
                <Progress
                    value={completion}
                    color={
                        completion >= 80
                            ? "success"
                            : completion >= 50
                                ? "warning"
                                : "danger"
                    }
                    style={{ flex: 1 }}
                />

                <span className="ms-50">
                    {completion}%
                </span>
            </div>
        );
    }
},
        {
            name: "عملیات",
            center: true,
            width: "100px",
            cell: (row) => (
                <Button.Ripple
                    color="flat-primary"
                    className="btn-icon"
                    onClick={() => navigate(`/UserDetails/${row.id}`)}
                >
                    <Eye size={18} />
                </Button.Ripple>
            )
        }
    ]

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
        const newPage = page.selected;

        setCurrentPage(newPage);

        setFilters((prev) => ({
            ...prev,
            PageNumber: newPage + 1, // API 1-based هست
        }));
    };

    const CustomPagination = () => (
        <ReactPaginate
            previousLabel=""
            nextLabel=""
            forcePage={filters.PageNumber - 1}
            onPageChange={handlePagination}
            pageCount={Math.ceil(users?.totalCount / filters.RowsOfPage) || 1}
            breakLabel="..."
            pageRangeDisplayed={2}
            marginPagesDisplayed={2}
            activeClassName="active"
            pageClassName="page-item"
            pageLinkClassName="page-link"
            previousClassName="page-item prev-item"
            nextClassName="page-item next-item"
            previousLinkClassName="page-link"
            nextLinkClassName="page-link"
            breakClassName="page-item"
            breakLinkClassName="page-link"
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


    if (!navigator.onLine) {
        return (
            <div className="p-3">
                <Alert color="warning">
                    ⚠️ اینترنت شما قطع است
                </Alert>
            </div>
        );
    }

     if (isLoading && !users) {
        return <ComponentSpinner />;
    }
    if (isError) {
        return (
            <div className="p-3">
                <Alert color="danger">
                    ❌ مشکلی در دریافت اطلاعات کاربران رخ داد
                </Alert>
            </div>
        );
    }
    console.log("09", users);
    return (
        <Fragment>
            <div className="app-user-list">
                <Row>
                    <Col lg="4" sm="6">
                        <StatsHorizontal
                            color="primary"
                            statTitle="کل کاربران"
                            icon={<Users size={20} />}
                            renderStats={
                                <h3 className="fw-bolder mb-75">
                                    {users?.totalCount || 0}
                                </h3>
                            }
                        />
                    </Col>

                    <Col lg="4" sm="6">
                        <StatsHorizontal
                            color="success"
                            statTitle="کاربران فعال"
                            icon={<CheckCircle size={20} />}
                            renderStats={
                                <h3 className="fw-bolder mb-75">
                                    {(users?.listUser ?? []).filter(x => x.active).length || 0}
                                </h3>
                            }
                        />
                    </Col>

                    <Col lg="4" sm="6">
                        <StatsHorizontal
                            color="danger"
                            statTitle="حذف شده"
                            icon={<XCircle size={20} />}
                            renderStats={
                                <h3 className="fw-bolder mb-75">
                                    {users?.listUser?.filter(x => x.isDelete)?.length || 0}
                                </h3>
                            }
                        />
                    </Col>
                </Row>
            </div>

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست اعضا </CardTitle>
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

                <Row className="px-1 mt-1 gy-1">

                <Col md="3">
    <Label>جستجو</Label>
    <Input
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
    />
</Col>

                    <Col md="2">
                        <Label>وضعیت</Label>
                        <Input
                            type="select"
                            value={filters.IsActiveUser}
                            onChange={(e) =>
                                setFilters({
                                    ...filters,
                                    IsActiveUser: e.target.value,
                                    PageNumber: 1
                                })
                            }
                        >
                            <option value="">همه</option>
                            <option value="true">فعال</option>
                            <option value="false">غیرفعال</option>
                        </Input>
                    </Col>

                    <Col md="2">
                        <Label>حذف شده</Label>
                        <Input
                            type="select"
                            value={filters.IsDeletedUser}
                            onChange={(e) =>
                                setFilters({
                                    ...filters,
                                    IsDeletedUser: e.target.value,
                                    PageNumber: 1
                                })
                            }
                        >
                            <option value="">همه</option>
                            <option value="true">بله</option>
                            <option value="false">خیر</option>
                        </Input>
                    </Col>

                    <Col md="2">
                        <Label>نقش</Label>
                        <Input
                            type="select"
                            value={filters.roleId}
                            onChange={(e) =>
                                setFilters({
                                    ...filters,
                                    roleId: e.target.value,
                                    PageNumber: 1
                                })
                            }
                        >
                            <option value="">همه</option>

                            {users?.roles?.map(role => (
                                <option
                                    key={role.id}
                                    value={role.id}
                                >
                                    {role.name}
                                </option>
                            ))}
                        </Input>
                    </Col>

                </Row>

           <div className="react-dataTable">
<DataTable
  noHeader
  columns={columns}
  data={tableData}
  pagination
  paginationServer
  paginationComponent={CustomPagination}
  customStyles={isDark ? darkStyles : ""}
/>
</div>
            </Card>

        </Fragment>
    );
};

export default UserList;