// ** React Imports
import { Fragment, useState, useMemo } from 'react'

// ** Third Party Components
import classnames from 'classnames'
import { Row, Col, Card, CardBody, Label, Input, FormGroup } from 'reactstrap'

// ** Calendar App Component Imports
import Calendar from './Calendar'

// ** Custom Hooks
import { useRTL } from '@hooks/useRTL'

// ** Styles
import '@styles/react/apps/app-calendar.scss'
import { useAdminSchedules } from '../../../utility/hooks/useAdminSchedules'
import { useTeacherSchedules } from '../../../utility/hooks/useTeacherSchedules'



// ** CalendarColors
const calendarsColor = {
  Business: 'primary',
  Holiday: 'success',
  Personal: 'danger',
  Family: 'warning',
  ETC: 'info'
}

// ** منابع داده‌ی قابل انتخاب
const DATA_SOURCES = [
  { value: 'schedules', label: 'برنامه کلاس‌ها' },
  { value: 'reports', label: 'گزارش‌ها' }
]

// ** تابع تبدیل داده خام schedule ها به فرمت FullCalendar
const mapScheduleToEvent = schedule => {
  const { id, startDate, endTime, AP, coursegroup } = schedule

  const start = new Date(startDate)

  let end = null
  if (endTime && /^\d{1,2}:\d{2}$/.test(endTime)) {
    const [hours, minutes] = endTime.split(':').map(Number)
    end = new Date(start)
    if (hours < 24) {
      end.setHours(hours, minutes, 0, 0)
      if (end <= start) {
        end.setDate(end.getDate() + 1)
      }
    } else {
      end = new Date(start.getTime() + 60 * 60 * 1000)
    }
  } else {
    end = new Date(start.getTime() + 60 * 60 * 1000)
  }

  return {
    id,
    title: coursegroup?.groupName || 'بدون عنوان',
    start,
    end,
    allDay: false,
    extendedProps: {
      calendar: AP ? 'Holiday' : 'Business'
    }
  }
}



const CalendarComponent = () => {
  const [dataSource, setDataSource] = useState('schedules')

  const { data: rawSchedules } = useAdminSchedules();
  const { data: rawReports } = useTeacherSchedules();
console.log(3333,rawReports);
console.log(2222,rawSchedules);

  // ** local states
  const [selectedEvent, setSelectedEvent] = useState({})
  const [calendarApi, setCalendarApi] = useState(null)
  const [addSidebarOpen, setAddSidebarOpen] = useState(false)
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(false)

  // ** Hooks
  const [isRtl] = useRTL()

const events = useMemo(() => {
  if (dataSource === 'schedules') {
    if (!rawSchedules || !Array.isArray(rawSchedules)) return []
    return rawSchedules.map(mapScheduleToEvent)
  }
  if (dataSource === 'reports') {
    if (!rawReports || !Array.isArray(rawReports)) return []
    return rawReports.map(mapScheduleToEvent)   // ⬅️ همون تابع schedule رو صدا بزن
  }
  return []
}, [dataSource, rawSchedules, rawReports])

  // ** شیء store جعلی که Calendar.js انتظارش رو داره
  const store = {
    events,
    selectedEvent,
    selectedCalendars: ['Personal', 'Business', 'Family', 'Holiday', 'ETC']
  }

  const dispatch = result => result

  const selectEvent = event => {
    setSelectedEvent(event)
    return event
  }

  const updateEvent = event => {
    console.log('updateEvent called with:', event)
    return event
  }

  const handleAddEventSidebar = () => setAddSidebarOpen(!addSidebarOpen)
  const toggleSidebar = val => setLeftSidebarOpen(val)

  const blankEvent = {
    title: '',
    start: '',
    end: '',
    allDay: false,
    url: '',
    extendedProps: {
      calendar: '',
      guests: [],
      location: '',
      description: ''
    }
  }

  return (
    <Fragment>
      <div className='app-calendar overflow-hidden border'>
        <Row className='g-0'>
          {/* <Col
            id='app-calendar-sidebar'
            className={classnames('col app-calendar-sidebar flex-grow-0 overflow-hidden d-flex flex-column', {
              show: leftSidebarOpen
            })}
          >
            <Card className='shadow-none border-0 mb-0 h-100'>
              <CardBody>
                <h5 className='mb-1'>منبع داده</h5>
                {DATA_SOURCES.map(source => (
                  <FormGroup check key={source.value} className='mb-50'>
                    <Label check>
                      <Input
                        type='radio'
                        name='dataSource'
                        checked={dataSource === source.value}
                        onChange={() => setDataSource(source.value)}
                      />
                      {source.label}
                    </Label>
                  </FormGroup>
                ))}
              </CardBody>
            </Card>
          </Col> */}
          <Col className='position-relative'>
            <Calendar
              isRtl={isRtl}
              store={store}
              dispatch={dispatch}
              blankEvent={blankEvent}
              calendarApi={calendarApi}
              selectEvent={selectEvent}
              updateEvent={updateEvent}
              toggleSidebar={toggleSidebar}
              calendarsColor={calendarsColor}
              setCalendarApi={setCalendarApi}
              handleAddEventSidebar={handleAddEventSidebar}
            />
          </Col>
          <div
            className={classnames('body-content-overlay', {
              show: leftSidebarOpen === true
            })}
            onClick={() => toggleSidebar(false)}
          ></div>
        </Row>
      </div>
    </Fragment>
  )
}

export default CalendarComponent