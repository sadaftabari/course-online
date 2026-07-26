// ** React Imports
import { Fragment, useContext } from "react";

// ** Reactstrap Imports
import {
    Row,
    Col,
    Card,
    CardHeader,
    CardTitle,
    CardBody,
    Progress, CardText, Button,
} from "reactstrap";


// ** Icons
import {
    Users,
    UserCheck,
    Calendar,
    CheckSquare,
    DollarSign,
    TrendingUp
} from "react-feather";
import StatsHorizontal from "../Global/StatsHorizontal";
import CardUserRoles from "./CardUserRoles";
import { ThemeColors } from '@src/utility/context/ThemeColors'
import { useSkin } from '@hooks/useSkin'

// ====================================================
// ** Dashboard Overview Stats
// ====================================================

const DashboardStats = ({ data }) => {
    console.log(3333, data);

    const { colors } = useContext(ThemeColors)
    const { skin } = useSkin()
    const trackBgColor = skin === 'dark' ? '#3b4253' : '#ebe9f1'
    const {
        allUser = 0,
        inCompeletUserCount = 0,
        allReserve = 0,
        allReserveAccept = 0,
        allPaymentCost = 0,
        activeUserPercent = 0,
        interActiveUserPercent = 0,
        reserveAcceptPercent = 0,
        reserveNotAcceptPercent = 0
    } = data ?? {};

    // فرمت کردن اعداد بزرگ (میلیون / میلیارد / تریلیون)
    const formatCurrency = (value) => {
        const num = Number(value);
        if (!num || isNaN(num)) return "0";

        const units = [
            { value: 1e12, symbol: "همت" },
            { value: 1e9, symbol: "میلیارد" },
            { value: 1e6, symbol: "میلیون" },
            { value: 1e3, symbol: "هزار" }
        ];

        for (const unit of units) {
            if (num >= unit.value) {
                return `${(num / unit.value).toFixed(1)} ${unit.symbol}`;
            }
        }

        return num.toLocaleString("fa-IR");
    };

    const reserveNotAccepted = allReserve - allReserveAccept;

    return (
        <Fragment>
            <Card className='card-congratulations-medal'>
                <CardBody>
                    <h5>Congratulations 🎉 !</h5>
                    <CardText className='font-small-3'>مجموع فروش مجموعه</CardText>
                    <h3 className='mb-75 mt-2 pt-50'>
                        <a href='/' onClick={e => e.preventDefault()}>
                            <h3 className="fw-bolder mb-75">
                                {formatCurrency(allPaymentCost)}
                            </h3>
                        </a>
                    </h3>
                    <Button color='primary'>View Sales</Button>
                    <img className='congratulation-medal' src={"/icons/badge.svg"} alt='Medal Pic' />
                </CardBody>
            </Card>
            {/* ===== کارت‌های آماری اصلی ===== */}
            <Row>
                <Col lg="4" sm="6">
                    <StatsHorizontal
                        color="primary"
                        statTitle="کل کاربران"
                        icon={<Users size={20} />}
                        renderStats={
                            <h3 className="fw-bolder mb-75">{allUser}</h3>
                        }
                    />
                </Col>

                <Col lg="4" sm="6">
                    <StatsHorizontal
                        color="warning"
                        statTitle="پروفایل ناقص"
                        icon={<UserCheck size={20} />}
                        renderStats={
                            <h3 className="fw-bolder mb-75">
                                {inCompeletUserCount}
                            </h3>
                        }
                    />
                </Col>

                <Col lg="4" sm="6">
                    <StatsHorizontal
                        color="info"
                        statTitle="کل رزروها"
                        icon={<Calendar size={20} />}
                        renderStats={
                            <h3 className="fw-bolder mb-75">{allReserve}</h3>
                        }
                    />
                </Col>

                <Col lg="4" sm="6">
                    <StatsHorizontal
                        color="success"
                        statTitle="رزروهای تایید شده"
                        icon={<CheckSquare size={20} />}
                        renderStats={
                            <h3 className="fw-bolder mb-75">
                                {allReserveAccept}
                            </h3>
                        }
                    />
                </Col>

                <Col lg="4" sm="6">
                    <StatsHorizontal
                        color="danger"
                        statTitle="مجموع درآمد"
                        icon={<DollarSign size={20} />}
                        renderStats={
                            <h3 className="fw-bolder mb-75">
                                {formatCurrency(allPaymentCost)}
                            </h3>
                        }
                    />
                </Col>

                <Col lg="4" sm="6">
                    <StatsHorizontal
                        color="secondary"
                        statTitle="رزروهای رد شده"
                        icon={<TrendingUp size={20} />}
                        renderStats={
                            <h3 className="fw-bolder mb-75">
                                {reserveNotAccepted}
                            </h3>
                        }
                    />
                </Col>
            </Row>
           <Row className="match-height">
  <Col lg="6" md="6" className="d-flex">
    <Card className="w-100 h-100">
      <CardHeader>
        <CardTitle tag="h4">وضعیت کلی سیستم</CardTitle>
      </CardHeader>

      <CardBody>
        <PercentRow
          label="کاربران فعال"
          value={activeUserPercent}
          color="success"
        />

        <PercentRow
          label="کاربران غیرفعال"
          value={interActiveUserPercent}
          color="info"
        />

        <PercentRow
          label="رزروهای تایید شده"
          value={reserveAcceptPercent}
          color="primary"
        />

        <PercentRow
          label="رزروهای تایید نشده"
          value={reserveNotAcceptPercent}
          color="danger"
        />
      </CardBody>
    </Card>
  </Col>

  <Col lg="6" md="6" className="d-flex">
    <div className="w-100 h-100">
      <CardUserRoles
        colors={colors}
        trackBgColor={trackBgColor}
      />
    </div>
  </Col>
</Row>

        </Fragment>
    );
};


const PercentRow = ({ label, value, color }) => (
    <div className="mb-2">
        <div className="d-flex justify-content-between mb-25">
            <span className="fw-bolder">{label}</span>
            <span className="text-muted">{value}%</span>
        </div>
        <Progress value={value} color={color} style={{ height: "8px" }} />
    </div>
);

export default DashboardStats;