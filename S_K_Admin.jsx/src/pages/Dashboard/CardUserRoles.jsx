// ** React Imports
import { useMemo } from 'react'

// ** Third Party Components
import Chart from 'react-apexcharts'
import { MoreVertical, Shield, Award, BookOpen, User, Users } from 'react-feather'

// ** Reactstrap Imports
import {
  Card,
  CardBody,
  CardText,
  CardTitle,
  CardHeader,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
  UncontrolledDropdown
} from 'reactstrap'

// ** Custom Hook
import { useUserManagement } from '../../utility/hooks/useUserManagement'
import ComponentSpinner from '../../@core/components/spinner/Loading-spinner'

// ====================================================
// ** نگاشت هر نقش به آیکون و رنگ
// ====================================================
const roleConfig = {
  admin: { title: 'ادمین', icon: Shield, colorKey: 'primary' },
  teacher: { title: 'مدرس', icon: BookOpen, colorKey: 'info' },
  student: { title: 'دانشجو', icon: User, colorKey: 'success' },
  GOD: { title: 'مدیر کل', icon: Award, colorKey: 'danger' }
}

const CardUserRoles = ({ colors, trackBgColor }) => {
  const { data: users, isLoading, isError } = useUserManagement({
    PageNumber: 1,
    RowsOfPage: 10000
  })

  // ** محاسبه‌ی تعداد و درصد هر نقش
  const roleStats = useMemo(() => {
    const allRoles = users?.roles ?? []
    const list = users?.listUser ?? []
    const total = list.length || 1

    return allRoles
      .map(role => {
        const count = list.filter(u => u.roles?.includes(role.name)).length
        const percentage = Number(((count / total) * 100).toFixed(1))
        const config = roleConfig[role.name] || {
          title: role.name,
          icon: Users,
          colorKey: 'secondary'
        }

        return {
          name: role.name,
          title: config.title,
          Icon: config.icon,
          color: colors?.[config.colorKey]?.main || '#7367f0',
          count,
          percentage
        }
      })
      .sort((a, b) => b.count - a.count)
  }, [users, colors])

  const renderStates = () => {
    if (!roleStats.length) {
      return <p className="text-muted mb-0">داده‌ای برای نمایش وجود ندارد</p>
    }

    return roleStats.map(role => {
      const chartOptions = {
        grid: {
          show: false,
          padding: {
            left: -15,
            right: -15,
            top: -12,
            bottom: -15
          }
        },
        colors: [role.color],
        plotOptions: {
          radialBar: {
            hollow: {
              size: '22%'
            },
            track: {
              background: trackBgColor
            },
            dataLabels: {
              showOn: 'always',
              name: {
                show: false
              },
              value: {
                show: false
              }
            }
          }
        },
        stroke: {
          lineCap: 'round'
        }
      }

      const RoleIcon = role.Icon

      return (
        <div key={role.name} className="browser-states">
          <div className="d-flex">
            <div
              className="rounded-circle d-flex align-items-center justify-content-center me-1"
              style={{
                width: 30,
                height: 30,
                backgroundColor: `${role.color}20`
              }}
            >
              <RoleIcon size={16} color={role.color} />
            </div>
            <h6 className="align-self-center mb-0">
              {role.title}
              <small className="text-muted ms-50">({role.count} نفر)</small>
            </h6>
          </div>
          <div className="d-flex align-items-center">
            <div className="fw-bold text-body-heading me-1">
              {role.percentage}%
            </div>
            <Chart
              options={chartOptions}
              series={[role.percentage]}
              type="radialBar"
              height={30}
              width={30}
            />
          </div>
        </div>
      )
    })
  }

  const renderContent = () => {
    if (isLoading) return <ComponentSpinner />
    if (isError) {
      return <p className="text-danger mb-0">خطا در دریافت اطلاعات کاربران</p>
    }
    return renderStates()
  }

  return (
    <Card className="card-browser-states">
      <CardHeader>
        <div>
          <CardTitle tag="h4">نقش‌های کاربران</CardTitle>
          <CardText className="font-small-2">
            از مجموع {users?.totalCount ?? 0} کاربر
          </CardText>
        </div>
       
      </CardHeader>
      <CardBody>{renderContent()}</CardBody>
    </Card>
  )
}

export default CardUserRoles