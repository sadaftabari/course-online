import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  Badge,
  Button,
  Spinner,
} from 'reactstrap'
import { Eye, MessageSquare } from 'react-feather'
import { useGetAllTicketsMine } from '../../utility/hooks/useGetAllTicketsMine'

const statusObj = {
  done: { title: 'بسته شده', color: 'light-success' },
  open: { title: 'در حال بررسی', color: 'light-warning' },
}

const formatDate = (isoDate) => {
  if (!isoDate) return '-'
  try {
    return new Date(isoDate).toLocaleDateString('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return isoDate
  }
}

export const MyTickets = () => {
  const { data, isLoading, isError, error } = useGetAllTicketsMine()
  const navigate = useNavigate()

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
        <Spinner color="primary" />
      </div>
    )
  }

  if (isError) {
    return (
      <Card body className="text-center text-danger">
        خطا در دریافت تیکت‌ها{error?.message ? `: ${error.message}` : ''}
      </Card>
    )
  }

  if (!data || data.length === 0) {
    return (
      <Card body className="text-center text-muted">
        هنوز تیکتی ثبت نکرده‌اید
      </Card>
    )
  }

  return (
    <Row className="g-2">
      {data.map((ticket) => {
        const status = ticket.isDone ? statusObj.done : statusObj.open

        return (
          <Col md="6" lg="4" key={ticket.id}>
            <Card className="h-100 shadow-sm">
              <CardBody className="d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-1">
                  <CardTitle tag="h5" className="mb-0 text-truncate">
                    {ticket.problem}
                  </CardTitle>
                  <Badge color={status.color} pill>
                    {status.title}
                  </Badge>
                </div>

                <p
                  className="text-muted small mb-2"
                  style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {ticket.describe}
                </p>

                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <small className="text-muted">
                    {formatDate(ticket.updateDate)}
                  </small>

                  <Button
                    color="link"
                    className="p-0 d-flex align-items-center gap-1"
                    onClick={() => navigate(`/Adminticketchat/${ticket.id}`)}
                  >
                    <Eye size={18} />
                  </Button>
                </div>
              </CardBody>
            </Card>
          </Col>
        )
      })}
    </Row>
  )
}

export default MyTickets