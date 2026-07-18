// ** Third Party Components
import Chart from 'react-apexcharts'
import { useMemo } from 'react'

// ** Reactstrap Imports
import { Card, CardHeader, CardTitle, CardBody, CardSubtitle, Spinner } from 'reactstrap'

// ** Hook
import { useGetDashboarTechnologiesDatas } from '../../utility/hooks/useGetDashboarTechnologiesDatas'

const DashboardTechnologiesData = () => {
  const { data: techs, isLoading, isError } = useGetDashboarTechnologiesDatas()
console.log("techs",techs);

  const colorPalette = [
    '#ffe700',
    '#FFA1A1',
    '#826bf8',
    '#00d4bd',
    '#2b9bf4',
    '#ff6b6b',
    '#4bc0c0',
    '#f77f00',
    '#8ac926',
    '#ff9f1c'
  ]

  const { labels, series, total, topLabel } = useMemo(() => {
    const list = techs ?? []

    const labels = list.map(item => item.techName)
    const series = list.map(item => item.countUsed)

    const total = series.reduce((sum, val) => sum + val, 0)

    const top = list.reduce(
      (max, item) => (item.countUsed > (max?.countUsed ?? -1) ? item : max),
      null
    )

    return {
      labels,
      series,
      total,
      topLabel: top?.techName ?? ''
    }
  }, [techs])

  const options = {
    labels,
    colors: colorPalette.slice(0, labels.length),
    legend: {
      show: true,
      position: 'bottom'
    },
    dataLabels: {
      enabled: true,
      formatter(val) {
        return `${parseInt(val)}%`
      }
    },
    plotOptions: {
      pie: {
        donut: {
          labels: {
            show: true,
            name: {
              fontSize: '1.5rem',
              fontFamily: 'Montserrat'
            },
            value: {
              fontSize: '1rem',
              fontFamily: 'Montserrat',
              formatter(val) {
                return `${val}`
              }
            },
            total: {
              show: true,
              fontSize: '1.2rem',
              label: topLabel || 'مجموع',
              formatter() {
                return total
              }
            }
          }
        }
      }
    },
    responsive: [
      {
        breakpoint: 992,
        options: {
          chart: {
            height: 380
          },
          legend: {
            position: 'bottom'
          }
        }
      },
      {
        breakpoint: 576,
        options: {
          chart: {
            height: 320
          },
          plotOptions: {
            pie: {
              donut: {
                labels: {
                  show: true,
                  name: {
                    fontSize: '1.2rem'
                  },
                  value: {
                    fontSize: '0.9rem'
                  },
                  total: {
                    fontSize: '1.2rem'
                  }
                }
              }
            }
          }
        }
      }
    ]
  }

  const renderContent = () => {
    if (isLoading) {
      return <Spinner />
    }

    if (isError) {
      return <p className="text-danger mb-0">خطا در دریافت اطلاعات تکنولوژی‌ها</p>
    }

    if (!techs || techs.length === 0 || total === 0) {
      return <p className="text-muted mb-0">داده‌ای برای نمایش وجود ندارد</p>
    }

    return <Chart options={options} series={series} type="donut" height={350} />
  }

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle className="mb-75" tag="h4">
            تکنولوژی‌های استفاده‌شده
          </CardTitle>
          <CardSubtitle className="text-muted">میزان استفاده از هر تکنولوژی</CardSubtitle>
        </div>
      </CardHeader>
      <CardBody>{renderContent()}</CardBody>
    </Card>
  )
}

export default DashboardTechnologiesData