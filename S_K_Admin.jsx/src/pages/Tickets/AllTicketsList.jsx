// ** React Imports
import { Fragment, useState, useEffect, useMemo, useRef, forwardRef } from 'react'
import { useNavigate } from 'react-router-dom'

// ** Third Party Components
import ReactPaginate from 'react-paginate'
import DataTable from 'react-data-table-component'
import { ChevronDown, Share, Printer, FileText, File, Grid, Copy, Eye, Check, CheckCircle, Clock, Plus } from 'react-feather'
import toast from 'react-hot-toast'

// ** Reactstrap Imports
import {
    Row,
    Col,
    Card,
    Input,
    Label,
    Button,
    CardTitle,
    CardHeader,
    DropdownMenu,
    DropdownItem,
    DropdownToggle,
    UncontrolledButtonDropdown
} from 'reactstrap'

import { useAcceptTicket } from '../../utility/hooks/useAcceptTicket'
import { useGetAllTickets } from '../../utility/hooks/useGetAllTickets'
import CreateTicketModal from './CreateTicketModal'

// ====================================================
// ** وضعیت تیکت بر اساس isDone بودنش
// ====================================================
const statusObj = {
    done: { title: 'پاسخ داده شده', color: 'light-success' },
    pending: { title: 'در انتظار پاسخ', color: 'light-warning' }
}

// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef((props, ref) => (
    <div className='form-check'>
        <Input type='checkbox' ref={ref} {...props} />
    </div>
))

const TicketTable = () => {

    const [pageNumber, setPageNumber] = useState(0)
    const [rowsOfPage, setRowsOfPage] = useState(10)
    const [searchValue, setSearchValue] = useState('')
    const [query, setQuery] = useState('')
    const [openModal, setOpenModal] = useState(false);
    const debounceRef = useRef(null)

    const navigate = useNavigate()
    const userdata = JSON.parse(localStorage.getItem("userdata"));

    useEffect(() => {
        if (debounceRef.current) clearTimeout(debounceRef.current)

        debounceRef.current = setTimeout(() => {
            setQuery(searchValue)
            setPageNumber(0)
        }, 500)

        return () => clearTimeout(debounceRef.current)
    }, [searchValue])

    const {
        data: apiData,
        isLoading,
        isFetching,
        isError,
        error
    } = useGetAllTickets({
        pageNumber,
        perPage: rowsOfPage,
        query
    })
    console.log("apiData", apiData);

    // ** تایید تیکت
    const { mutate: acceptTicketMutation, isPending } = useAcceptTicket()

    const handleAcceptTicket = (id) => {
        acceptTicketMutation(id, {
            onSuccess: () => {
                toast.success('تیکت با موفقیت تایید شد')
            },
            onError: (error) => {
                console.log(error)
            },
        })
    }

    // ** فرمت کردن تاریخ به شکل خوانا
    const formatDate = (isoDate) => {
        if (!isoDate) return '-'
        return new Date(isoDate).toLocaleDateString('fa-IR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const columns = [
     {
  name: "دانش آموز",
  sortable: true,
  selector: row => row.userId,
  cell: row => (
    <span
      className="text-primary cursor-pointer"
      onClick={() => navigate(`/UserDetails/${row.userId}`)}
    >
      {row.userId}
    </span>
  )
},
        {
            name: 'موضوع',
            selector: row => row.problem,
            sortable: true
        },
        {
            name: 'توضیحات',
            selector: row => row.describe,
            sortable: false,
            cell: row => (
                <span className='text-truncate d-inline-block' style={{ maxWidth: '250px' }}>
                    {row.describe}
                </span>
            )
        },
        {
            name: 'تاریخ ثبت',
            selector: row => row.insetDate,
            sortable: true,
            cell: row => formatDate(row.insetDate)
        },
        {
            name: 'آخرین بروزرسانی',
            selector: row => row.updateDate,
            sortable: true,
            cell: row => formatDate(row.updateDate)
        },
        {
            name: 'پشتیبان',
            selector: row => row.supporterId,
            sortable: true,
            cell: row => row.supporterId ?? 'تخصیص نیافته'
        },
        {
            name: 'وضعیت',
            cell: row => (
                row.supporterId ? (
                    <span className="badge bg-light-success d-flex align-items-center gap-1">
                        <CheckCircle size={12} />
                        تایید شده
                    </span>
                ) : (
                    <span className="badge bg-light-warning d-flex align-items-center gap-1">
                        <Clock size={12} />
                        در انتظار تایید
                    </span>
                )
            )
        },
        {
            name: 'عملیات',
            allowOverflow: true,
            cell: (row) => {
                // ** آیا پشتیبان همین تیکت، خود ادمین لاگین‌شده هست؟
                const isMyTicket = !!userdata?.id && row.supporterId === userdata.id

                return (
                    <div className='d-flex align-items-center gap-1'>
                        {row.supporterId && isMyTicket && (
                            <Button
                                color='link'
                                className='p-0'
                                title={isMyTicket ? 'تیکت شما - مشاهده گفتگو' : 'مشاهده گفتگو'}
                                onClick={() => navigate(`/Adminticketchat/${row.id}`)}
                            >
                                <Eye
                                    size={16}
                                    className={isMyTicket ? 'text-success' : 'text-secondary'}
                                    style={isMyTicket ? { filter: 'drop-shadow(0 0 1px rgba(40,167,69,0.6))' } : undefined}
                                />
                            </Button>
                        )}

                        {/* ✅ Accept ticket button - فقط برای تیکت‌های تایید نشده نمایش داده می‌شه */}
                        {!row.supporterId ? (
                            <Button
                                color='success'
                                size='sm'
                                disabled={isPending}
                                onClick={() => handleAcceptTicket(row.id)}
                            >
                                تایید تیکت
                            </Button>
                        ) : isMyTicket ? (
                            <span className="badge bg-light-success">
                                تیکت شما
                            </span>
                        ) : (
                            <span className="text-success">
                                تایید شده توسط ID: {row.supporterId}
                            </span>
                        )}
                    </div>
                )
            }
        }
    ]

    const tableData = useMemo(() => (
        apiData?.map(ticket => ({
            id: ticket.id,
            userId: ticket.userId,
            problem: ticket.problem,
            describe: ticket.describe,
            insetDate: ticket.insetDate,
            updateDate: ticket.updateDate,
            errorId: ticket.errorId,
            supporterId: ticket.supporterId,
            ticketTypeId: ticket.ticketTypeId,
            statusKey: ticket.isDone ? 'done' : 'pending'
        })) || []
    ), [apiData])

    const totalCount = apiData?.totalCount ?? tableData.length

    // ** Function to handle filter - فقط مقدار اینپوت رو ست می‌کنه؛ useEffect بالا debounce و آپدیت Query رو انجام میده
    const handleFilter = e => {
        setSearchValue(e.target.value)
    }

    // ** Function to handle Pagination (سرور-ساید: pageNumber از 0-based ری‌اکت‌پجینیت به 1-based API)
    const handlePagination = page => {
        setPageNumber(page.selected + 1)
    }

    // ** تعداد کل صفحات بر اساس totalCount که از سرور میاد
    const pageCount = Math.ceil((totalCount || 0) / rowsOfPage) || 1

    // ** Custom Pagination
    const CustomPagination = () => (
        <ReactPaginate
            previousLabel=''
            nextLabel=''
            forcePage={pageNumber - 1}
            onPageChange={handlePagination}
            pageCount={pageCount}
            breakLabel='...'
            pageRangeDisplayed={2}
            marginPagesDisplayed={2}
            activeClassName='active'
            pageClassName='page-item'
            breakClassName='page-item'
            nextLinkClassName='page-link'
            pageLinkClassName='page-link'
            breakLinkClassName='page-link'
            previousLinkClassName='page-link'
            nextClassName='page-item next-item'
            previousClassName='page-item prev-item'
            containerClassName='pagination react-paginate separated-pagination pagination-sm justify-content-end pe-1 mt-1'
        />
    )

    function convertArrayOfObjectsToCSV(array) {
        let result

        const columnDelimiter = ','
        const lineDelimiter = '\n'
        const keys = tableData.length ? Object.keys(tableData[0]) : []
        result = ''
        result += keys.join(columnDelimiter)
        result += lineDelimiter

        array.forEach(item => {
            let ctr = 0
            keys.forEach(key => {
                if (ctr > 0) result += columnDelimiter
                result += item[key]
                ctr++
            })
            result += lineDelimiter
        })

        return result
    }

    function downloadCSV(array) {
        const link = document.createElement('a')
        let csv = convertArrayOfObjectsToCSV(array)
        if (csv === null) return

        const filename = 'tickets-export.csv'

        if (!csv.match(/^data:text\/csv/i)) {
            csv = `data:text/csv;charset=utf-8,${csv}`
        }

        link.setAttribute('href', encodeURI(csv))
        link.setAttribute('download', filename)
        link.click()
    }

    if (isError) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle tag='h4'>لیست تیکت‌ها</CardTitle>
                </CardHeader>
                <div className='p-2 text-danger'>
                    خطا در دریافت اطلاعات: {error?.message || 'خطای ناشناخته'}
                </div>
            </Card>
        )
    }

    return (
        <Fragment>
            <Card>
                <CardHeader className='flex-md-row flex-column align-md-items-center align-items-start border-bottom'>
                    <CardTitle tag='h4'>لیست تیکت‌ها</CardTitle>
                    <div className='d-flex mt-md-0 mt-1'>
                        <UncontrolledButtonDropdown>
                            <DropdownToggle color='secondary' caret outline>
                                <Share size={15} />
                                <span className='align-middle ms-50'>Export</span>
                            </DropdownToggle>
                            <DropdownMenu>
                                <DropdownItem className='w-100'>
                                    <Printer size={15} />
                                    <span className='align-middle ms-50'>Print</span>
                                </DropdownItem>
                                <DropdownItem className='w-100' onClick={() => downloadCSV(tableData)}>
                                    <FileText size={15} />
                                    <span className='align-middle ms-50'>CSV</span>
                                </DropdownItem>
                                <DropdownItem className='w-100'>
                                    <Grid size={15} />
                                    <span className='align-middle ms-50'>Excel</span>
                                </DropdownItem>
                                <DropdownItem className='w-100'>
                                    <File size={15} />
                                    <span className='align-middle ms-50'>PDF</span>
                                </DropdownItem>
                                <DropdownItem className='w-100'>
                                    <Copy size={15} />
                                    <span className='align-middle ms-50'>Copy</span>
                                </DropdownItem>
                            </DropdownMenu>
                        </UncontrolledButtonDropdown>

                        <Button onClick={() => setOpenModal(true)} className='ms-2' color='primary' >
                            <Plus size={15} />
                            <span className='align-middle ms-50'>افزودن تیکت </span>
                        </Button>
                    </div>
                </CardHeader>
                <Row className='justify-content-end mx-0'>
                    <Col className='d-flex align-items-center justify-content-end mt-1' md='6' sm='12'>
                        <Label className='me-1' for='search-input'>
                            Search
                        </Label>
                        <Input
                            className='dataTable-filter mb-50'
                            type='text'
                            bsSize='sm'
                            id='search-input'
                            value={searchValue}
                            onChange={handleFilter}
                        />
                    </Col>
                </Row>
                <div className='react-dataTable react-dataTable-selectable-rows'>
                    <DataTable
                        noHeader
                        pagination
                        paginationServer
                        selectableRows
                        columns={columns}
                        paginationTotalRows={totalCount}
                        paginationPerPage={rowsOfPage}
                        progressPending={isLoading || isFetching}
                        className='react-dataTable'
                        sortIcon={<ChevronDown size={10} />}
                        paginationComponent={CustomPagination}
                        paginationDefaultPage={pageNumber - 1}
                        selectableRowsComponent={BootstrapCheckbox}
                        data={tableData} />
                </div>
            </Card>
            <CreateTicketModal
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
                onSuccess={(ticket) => {
                    console.log(ticket);

                    // در صورت نیاز:
                    // navigate(`/panel/tickets/${ticket.id}`);
                    // یا queryClient.invalidateQueries(...)
                }}
            />
        </Fragment>
    )
}

export default TicketTable