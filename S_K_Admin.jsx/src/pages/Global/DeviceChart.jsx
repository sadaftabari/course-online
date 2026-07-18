import { Doughnut } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { Monitor, Tablet, Smartphone, ArrowDown, ArrowUp } from "react-feather";
import { Card, CardHeader, CardTitle, CardBody } from "reactstrap";

ChartJS.register(ArcElement, Tooltip, Legend);

const DeviceChart = ({ course, successColorShade, warningLightColor, primary }) => {



    const likes = course.likeCount;
    const dislikes = course.dissLikeCount;
    const hasData = likes + dislikes > 0;
    const total = likes + dislikes;

    const likePercent = total ? (likes / total) * 100 : 50;
    const dislikePercent = total ? (dislikes / total) * 100 : 50;

    const data = {
        labels: ["لایک", "دیسلایک"],
        datasets: [
            {
                data: [likePercent, dislikePercent],
                backgroundColor: ["#28c76f", "#ea5455"],
                borderWidth: 0
            }
        ]
    };

    const options = {
        maintainAspectRatio: false,
        cutout: "60%",
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        return `${context.label}: ${context.raw}%`;
                    }
                }
            }
        }
    };

    return (
        <Card>
            <CardHeader>
                <h1> بازخورد کاربران </h1>   </CardHeader>

            <CardBody>
                <div style={{ height: "275px" }}>
                    {hasData ? (
                        <Doughnut data={data} options={options} />
                    ) : (
                        <div className="h-100 d-flex align-items-center justify-content-center text-muted">
                            هنوز هیچ بازخوردی ثبت نشده است.
                        </div>
                    )}
                </div>

                <div className="d-flex justify-content-between mt-3">
                    <div className="d-flex align-items-center">
                        <span className="me-2">👍</span>
                        <span>لایک</span>
                    </div>

                    <strong>{course.likeCount}</strong>
                </div>

                <div className="d-flex justify-content-between mt-2">
                    <div className="d-flex align-items-center">
                        <span className="me-2">👎</span>
                        <span>دیسلایک</span>
                    </div>

                    <strong>{course.dissLikeCount}</strong>
                </div>
            </CardBody>
        </Card>
    );
};

export default DeviceChart;