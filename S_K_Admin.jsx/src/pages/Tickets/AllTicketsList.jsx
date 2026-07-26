// ** React Imports
import { Fragment, useState, useEffect, useMemo, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

// ** Third Party Components
import { Share, Printer, FileText, File, Grid, Copy, Eye, CheckCircle, Clock, Plus, User } from 'react-feather'
import toast from 'react-hot-toast'

// ** Reactstrap Imports
import {
    Row,
    Col,
    Card,
    CardBody,
    Input,
    Label,
    Button,
    CardTitle,
    CardHeader,
    Badge,
    Spinner,
    DropdownMenu,
    DropdownItem,
    DropdownToggle,
    UncontrolledButtonDropdown
} from 'reactstrap'

import { useAcceptTicket } from '../../utility/hooks/useAcceptTicket'
import { useGetAllTickets } from '../../utility/hooks/useGetAllTickets'
import CreateTicketModal from './CreateTicketModal'
import { useUserManagement } from '../../utility/hooks/useUserManagement'

const FETCH_ALL_USER_PAGE_NUMBER = 1
const FETCH_ALL_TICKET_PAGE_NUMBER = 0
const FETCH_ALL_ROWS = 1000000000

const TicketTable = () => {

    const [searchValue, setSearchValue] = useState('')
    const [query, setQuery] = useState('')
    const [openModal, setOpenModal] = useState(false)
    const debounceRef = useRef(null)

    const navigate = useNavigate()
    const userdata = JSON.parse(localStorage.getItem("userdata"))

    useEffect(() => {
        if (debounceRef.current) clearTimeout(debounceRef.current)

        debounceRef.current = setTimeout(() => {
            setQuery(searchValue)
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
        pageNumber: FETCH_ALL_TICKET_PAGE_NUMBER,
        perPage: FETCH_ALL_ROWS,
        query
    })

    const {
        data: usersData,
        isLoading: isUsersLoading
    } = useUserManagement({
        pageNumber: FETCH_ALL_USER_PAGE_NUMBER,
        perPage: FETCH_ALL_ROWS,
        query: ''
    })

    const userMap = useMemo(() => {
        const map = {}
        const list = usersData?.listUser || []
        list.forEach(u => {
            const fullName = `${u.fName || ''} ${u.lName || ''}`.trim()
            map[u.id] = fullName || u.userName || `کاربر #${u.id}`
        })
        return map
    }, [usersData])

    const getUserName = (id) => {
        if (!id && id !== 0) return null
        return userMap[id] || `کاربر #${id}`
    }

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

    const handleFilter = e => {
        setSearchValue(e.target.value)
    }

    function convertArrayOfObjectsToCSV(array) {
        let result

        const columnDelimiter = ','
        const lineDelimiter = '\n'
        const keys = array.length ? Object.keys(array[0]) : []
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

    // ** تعیین رنگ و وضعیت کارت بر اساس تایید تیکت
    const getCardStatus = (row) => {
        const isMyTicket = !!userdata?.id && row.supporterId === userdata.id

        if (isMyTicket) {
            return {
                borderClass: 'border-primary',
                badgeClass: 'bg-light-primary',
                icon: <CheckCircle size={12} />,
                label: 'تایید شده توسط شما'
            }
        }
        if (row.supporterId) {
            return {
                borderClass: 'border-success',
                badgeClass: 'bg-light-success',
                icon: <CheckCircle size={12} />,
                label: 'تایید شده'
            }
        }
        return {
            borderClass: 'border-warning',
            badgeClass: 'bg-light-warning',
            icon: <Clock size={12} />,
            label: 'در انتظار تایید'
        }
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

    const loading = isLoading || isFetching || isUsersLoading

    return (
        <Fragment>
            <Card>
                <CardHeader className='flex-md-row flex-column align-md-items-center align-items-start border-bottom'>
                    <CardTitle tag='h4'>لیست تیکت‌ها</CardTitle>
                    <div className='d-flex mt-md-0 mt-1'>
                    

                        <Button onClick={() => setOpenModal(true)} className='ms-2' color='primary'>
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

                {/* ** راهنمای رنگ‌ها */}
                <div className='d-flex flex-wrap gap-3 px-2 pb-2'>
                    <div className='d-flex align-items-center gap-1'>
                        <span className='d-inline-block' style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: '#ff9f43' }} />
                        <small>در انتظار تایید</small>
                    </div>
                    <div className='d-flex align-items-center gap-1'>
                        <span className='d-inline-block' style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: '#28c76f' }} />
                        <small>تایید شده</small>
                    </div>
                    <div className='d-flex align-items-center gap-1'>
                        <span className='d-inline-block' style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: '#00cfe8' }} />
                        <small>تایید شده توسط شما</small>
                    </div>
                </div>

                <CardBody>
                    {loading ? (
                        <div className='d-flex justify-content-center align-items-center py-5'>
                            <Spinner color='primary' />
                        </div>
                    ) : tableData.length === 0 ? (
                        <div className='text-center py-5 text-muted'>هیچ تیکتی یافت نشد</div>
                    ) : (
                        <Row>
                            {tableData.map(row => {
                                const status = getCardStatus(row)
                                const isMyTicket = !!userdata?.id && row.supporterId === userdata.id
                                const studentName = getUserName(row.userId)
                                const supporterName = row.supporterId ? getUserName(row.supporterId) : null

                                return (
                                    <Col key={row.id} xl='4' lg='6' md='6' sm='12' className='mb-1'>
                                        <Card
                                            className={`h-100 border-start border-4 ${status.borderClass} shadow-sm`}
                                        >
                                            <CardBody>
                                                <div className='d-flex justify-content-between align-items-start mb-1'>
                                                    <span
                                                        className='text-primary cursor-pointer d-flex align-items-center gap-1 fw-bold'
                                                        onClick={() => navigate(`/UserDetails/${row.userId}`)}
                                                    >
                                                        <User size={14} />
                                                        {studentName}
                                                    </span>
                                                    <Badge className={`d-flex align-items-center gap-1 ${status.badgeClass}`}>
                                                        {status.icon}
                                                        {status.label}
                                                    </Badge>
                                                </div>

                                                <h6 className='mb-50'>{row.problem}</h6>
                                                <p className='text-truncate mb-1' style={{ maxWidth: '100%' }} title={row.describe}>
                                                    {row.describe}
                                                </p>

                                                <div className='d-flex flex-column gap-25 mb-1'>
                                                    <small className='text-muted'>تاریخ ثبت: {formatDate(row.insetDate)}</small>
                                                    <small className='text-muted'>آخرین بروزرسانی: {formatDate(row.updateDate)}</small>
                                                    {supporterName && (
                                                        <small className='text-muted'>پشتیبان: {supporterName}</small>
                                                    )}
                                                </div>

                                                <div className='d-flex align-items-center justify-content-end gap-1'>
                                                    {row.supporterId && isMyTicket && (
                                                        <Button
                                                            color='link'
                                                            className='p-0'
                                                            title='مشاهده گفتگو'
                                                            onClick={() => navigate(`/Adminticketchat/${row.id}`)}
                                                        >
                                                            <Eye size={16} className='text-success' />
                                                        </Button>
                                                    )}

                                                    {!row.supporterId && (
                                                        <Button
                                                            color='success'
                                                            size='sm'
                                                            disabled={isPending}
                                                            onClick={() => handleAcceptTicket(row.id)}
                                                        >
                                                            تایید تیکت
                                                        </Button>
                                                    )}
                                                </div>
                                            </CardBody>
                                        </Card>
                                    </Col>
                                )
                            })}
                        </Row>
                    )}
                </CardBody>
            </Card>

            <CreateTicketModal
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
                onSuccess={(ticket) => {
                    console.log(ticket)
                }}
            />
        </Fragment>
    )
}

export default TicketTable