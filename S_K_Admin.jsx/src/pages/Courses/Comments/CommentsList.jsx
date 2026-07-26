// CommentsList.jsx
import React, { Fragment } from "react";
import {
    Col,
    Row,
    Card,
    CardHeader,
    CardTitle,
    Input,
    Label,
    Button,
    Badge,
} from "reactstrap";
import { ChevronDown, MessageSquare, CheckCircle, XCircle } from "react-feather";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import toast from "react-hot-toast";
import ComponentSpinner from "../../../@core/components/spinner/Loading-spinner";
import StatsHorizontal from "../../Global/StatsHorizontal";
import { useAcceptCourseComment } from "../../../utility/hooks/useAcceptCourseComment";
import { dataTableCustomStyles } from "../../dataTableCustomStyles";

export const CommentsList = ({
    data,
    isLoading,
    searchValue,
    onSearchChange,
    acceptFilter,
    onAcceptFilterChange,
    currentPage,
    onPageChange,
}) => {
    const { mutate: acceptComment, isLoading: isAccepting } = useAcceptCourseComment();

    const handleAccept = (commentId) => {
        acceptComment(commentId, {
            onSuccess: () => {
                toast.success("کامنت با موفقیت تایید شد");
            },
            onError: () => {
                toast.error("مشکلی در تایید کامنت پیش آمد");
            },
        });
    };

    const rowsPerPage = 10;

    // سرور خودش صفحه‌بندی می‌کنه (PageNumber/RowsOfPage)، پس data.comments
    // همیشه دقیقاً همون ردیف‌های صفحهٔ جاریه؛ نیازی به برش دوباره سمت کلاینت نیست.
    const pageComments = data?.comments?.slice().reverse() || [];
    const totalComments = data?.totalCount ?? pageComments.length;
    const pageCount = Math.ceil(totalComments / rowsPerPage) || 1;

    const acceptedCount = pageComments.filter((item) => item.accept).length;
    const notAcceptedCount = pageComments.length - acceptedCount;

    const CustomPagination = () => (
        <ReactPaginate
            previousLabel=""
            nextLabel=""
            forcePage={currentPage}
            onPageChange={(page) => onPageChange(page.selected)}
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

    const columns = [
        {
            name: "نویسنده",
            selector: (row) => row.userFullName,
            sortable: true,
            minWidth: "180px",
            cell: (row) => (
                <div className="d-flex align-items-center">
                    {row.pictureAddress ? (
                        <img
                            src={row.pictureAddress}
                            alt={row.userFullName}
                            className="rounded-circle me-50"
                            width="28"
                            height="28"
                        />
                    ) : null}
                    <span>{row.userFullName}</span>
                </div>
            ),
        },
        {
            name: "عنوان کامنت",
            selector: (row) => row.commentTitle,
            sortable: true,
            minWidth: "180px",
        },
        {
            name: "متن کامنت",
            selector: (row) => row.describe,
            minWidth: "220px",
            cell: (row) => (
                <span title={row.describe}>
                    {row.describe?.length > 40
                        ? `${row.describe.slice(0, 40)}...`
                        : row.describe}
                </span>
            ),
        },
        {
            name: "دوره",
            selector: (row) => row.courseTitle,
            sortable: true,
            minWidth: "180px",
        },
        {
            name: "لایک/دیسلایک",
            width: "130px",
            cell: (row) => (
                <span>
                    👍 {row.likeCount} &nbsp; 👎 {row.disslikeCount}
                </span>
            ),
        },
        {
            name: "وضعیت",
            selector: (row) => row.accept,
            sortable: true,
            width: "120px",
            cell: (row) => (
                <Badge color={row.accept ? "light-success" : "light-secondary"} pill>
                    {row.accept ? "تایید شده" : "تایید نشده"}
                </Badge>
            ),
        },
        {
            name: "عملیات",
            allowOverflow: true,
            minWidth: "150px",
            cell: (row) =>
                row.accept ? (
                    <Button size="sm" color="light-success" disabled>
                        <CheckCircle size={14} />
                        <span className="align-middle ms-50">تایید شده</span>
                    </Button>
                ) : (
                    <Button
                        size="sm"
                        color="primary"
                        disabled={isAccepting}
                        onClick={() => handleAccept(row.commentId)}
                    >
                        <CheckCircle size={14} />
                        <span className="align-middle ms-50">تایید کردن</span>
                    </Button>
                ),
        },
    ];

    return (
        <Fragment>
            <div className="app-user-list">
                <Row>
                    <Col lg="4" sm="12">
                        <StatsHorizontal
                            color="primary"
                            statTitle="تعداد کل کامنت‌ها"
                            icon={<MessageSquare size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{totalComments}</h3>}
                        />
                    </Col>
                    <Col lg="4" sm="12">
                        <StatsHorizontal
                            color="success"
                            statTitle="تایید شده (این صفحه)"
                            icon={<CheckCircle size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{acceptedCount}</h3>}
                        />
                    </Col>
                    <Col lg="4" sm="12">
                        <StatsHorizontal
                            color="secondary"
                            statTitle="تایید نشده (این صفحه)"
                            icon={<XCircle size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{notAcceptedCount}</h3>}
                        />
                    </Col>
                </Row>
            </div>

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست کامنت‌ها</CardTitle>
                </CardHeader>

                <Row className="mx-0 px-1 pt-1">
                    {/* <Col md="3" sm="12" className="mb-1">
                        <Label for="accept-filter">وضعیت</Label>
                        <Input
                            type="select"
                            id="accept-filter"
                            bsSize="sm"
                            value={acceptFilter}
                            onChange={(e) => onAcceptFilterChange(e.target.value)}
                        >
                            <option value="">همه</option>
                            <option value="true">تایید شده</option>
                            <option value="false">تایید نشده</option>
                        </Input>
                    </Col> */}
                    <Col md="6" sm="12" className="mb-1 d-flex align-items-end">
                        <div className="w-100">
                            <Label for="search-input">جستجو</Label>
                            <Input
                                className="dataTable-filter"
                                type="text"
                                bsSize="sm"
                                id="search-input"
                                placeholder="جستجو بر اساس عنوان نظر "
                                value={searchValue}
                                onChange={(e) => onSearchChange(e.target.value)}
                            />
                        </div>
                    </Col>
                </Row>
                <div className="react-dataTable react-dataTable-selectable-rows">
                    {isLoading && (
                        <div className="position-absolute w-100 h-100 d-flex align-items-center justify-content-center" style={{ zIndex: 1 }}>
                            <ComponentSpinner />
                        </div>
                    )}
                    <DataTable
                        noHeader
                        pagination
                        paginationServer
                        columns={columns}
                        paginationPerPage={rowsPerPage}
                        className="react-dataTable"
                        sortIcon={<ChevronDown size={10} />}
                        paginationComponent={CustomPagination}
                        customStyles={dataTableCustomStyles} 
                        data={pageComments}
                    />
                </div>
            </Card>
        </Fragment>
    );
};

export default CommentsList;