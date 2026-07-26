// ** React Imports
import { Fragment } from 'react'
import { useNavigate } from 'react-router-dom'

// ** Third Party Components
import { Eye, CheckCircle, Clock } from 'react-feather'

// ** Reactstrap Imports
import {
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardHeader,
  Badge,
  Button,
  Spinner,
} from 'reactstrap'

import { useGetAllTicketsMine } from '../../utility/hooks/useGetAllTicketsMine'

// ** تعیین رنگ و وضعیت کارت بر اساس وضعیت تیکت (دقیقا هم‌راستا با TicketTable)
const getCardStatus = (ticket) => {
  if (ticket.isDone) {
    return {
      borderClass: 'border-success',
      badgeClass: 'bg-light-success',
      icon: <CheckCircle size={12} />,
      label: 'بسته شده',
    }
  }
  return {
    borderClass: 'border-warning',
    badgeClass: 'bg-light-warning',
    icon: <Clock size={12} />,
    label: 'در حال بررسی',
  }
}

const formatDate = (isoDate) => {
  if (!isoDate) return '-'
  try {
    return new Date(isoDate).toLocaleDateString('fa-IR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return isoDate
  }
}

export const MyTickets = () => {
  const { data, isLoading, isFetching, isError, error } = useGetAllTicketsMine()
  const navigate = useNavigate()

  const loading = isLoading || isFetching

  if (isError) {
    return (
      <Card>
        <CardHeader>
          <CardTitle tag='h4'>تیکت‌های من</CardTitle>
        </CardHeader>
        <div className='p-2 text-danger'>
          خطا در دریافت تیکت‌ها: {error?.message || 'خطای ناشناخته'}
        </div>
      </Card>
    )
  }

  return (
    <Fragment>
      <Card>
        <CardHeader className='flex-md-row flex-column align-md-items-center align-items-start border-bottom'>
          <CardTitle tag='h4'>تیکت‌های من</CardTitle>
        </CardHeader>

        {/* ** راهنمای رنگ‌ها */}
        <div className='d-flex flex-wrap gap-3 px-2 pb-2'>
          <div className='d-flex align-items-center gap-1'>
            <span className='d-inline-block' style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: '#ff9f43' }} />
            <small>در حال بررسی</small>
          </div>
          <div className='d-flex align-items-center gap-1'>
            <span className='d-inline-block' style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: '#28c76f' }} />
            <small>بسته شده</small>
          </div>
        </div>

        <CardBody>
          {loading ? (
            <div className='d-flex justify-content-center align-items-center py-5'>
              <Spinner color='primary' />
            </div>
          ) : !data || data.length === 0 ? (
            <div className='text-center py-5 text-muted'>هنوز تیکتی ثبت نکرده‌اید</div>
          ) : (
            <Row>
              {data.map((ticket) => {
                const status = getCardStatus(ticket)

                return (
                  <Col key={ticket.id} xl='4' lg='6' md='6' sm='12' className='mb-1'>
                    <Card className={`h-100 border-start border-4 ${status.borderClass} shadow-sm`}>
                      <CardBody>
                        <div className='d-flex justify-content-between align-items-start mb-1'>
                          <CardTitle tag='h6' className='mb-0 text-truncate'>
                            {ticket.problem}
                          </CardTitle>
                          <Badge className={`d-flex align-items-center gap-1 ${status.badgeClass}`}>
                            {status.icon}
                            {status.label}
                          </Badge>
                        </div>

                        <p className='text-truncate mb-1' style={{ maxWidth: '100%' }} title={ticket.describe}>
                          {ticket.describe}
                        </p>

                        <div className='d-flex flex-column gap-25 mb-1'>
                          {ticket.insetDate && (
                            <small className='text-muted'>تاریخ ثبت: {formatDate(ticket.insetDate)}</small>
                          )}
                          <small className='text-muted'>آخرین بروزرسانی: {formatDate(ticket.updateDate)}</small>
                        </div>

                        <div className='d-flex align-items-center justify-content-end gap-1'>
                          <Button
                            color='link'
                            className='p-0'
                            title='مشاهده گفتگو'
                            onClick={() => navigate(`/Adminticketchat/${ticket.id}`)}
                          >
                            <Eye size={16} className='text-success' />
                          </Button>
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
    </Fragment>
  )
}

export default MyTickets