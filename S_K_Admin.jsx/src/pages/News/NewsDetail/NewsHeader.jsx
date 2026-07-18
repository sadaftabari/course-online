import {
    Card,
    CardBody,
    Row,
    Col,
    Badge,
    Button
} from "reactstrap";
import {
    Eye,
    Heart,
    MessageCircle,
    Star,
    Calendar,
    Edit
} from "react-feather";

const IMAGE_BASE_URL = "http://188.121.104.25:3001/";

export default function NewsHeader({ news, setOpen }) {
    const item = news?.detailsNewsDto;

    if (!item) return null;

    return (
        <Card className="shadow-sm border-0">
            <CardBody>
                <Row className="align-items-stretch ">

                    <Col lg="3" md="4">
                        <div className="h-100">
                            <img
                                src={
                                    item.currentImageAddress ||
                                    "/reactt.jfif"
                                }
                                alt={item.title}
                                className="w-100 h-100 rounded"
                                style={{ objectFit: "cover" }}
                            />
                        </div>
                    </Col>


                    <Col lg="9" md="8">

                        <div className="d-flex justify-content-between align-items-start">

                            <div>

                                <h2 className="fw-bold mb-1">
                                    {item.title}
                                </h2>

                                <div className="mb-1 text-muted">
                                    {item.googleTitle}
                                </div>

                                <div className="d-flex flex-wrap gap-1 mb-2">

                                    <Badge color={item.active ? "light-success" : "light-danger"}>
                                        {item.active ? "فعال" : "غیرفعال"}
                                    </Badge>

                                    <Badge color="light-primary">
                                        {item.newsCatregoryName}
                                    </Badge>

                                    {item.isSlider && (
                                        <Badge color="light-warning">
                                            اسلایدر
                                        </Badge>
                                    )}

                                </div>

                                <p className="text-muted mb-2">
                                    {item.miniDescribe}
                                </p>

                            </div>

                            <Button onClick={() => setOpen(true)} color="primary">
                                <Edit size={16} className="me-50" />
                                ویرایش
                            </Button>

                        </div>

                        <hr />

                        <div className="d-flex flex-wrap gap-3">

                            <div className="d-flex align-items-center">
                                <Eye size={17} className="me-50 text-primary" />
                                <span>{item.currentView} بازدید</span>
                            </div>

                            <div className="d-flex align-items-center">
                                <Heart size={17} className="me-50 text-danger" />
                                <span>{item.currentLikeCount} لایک</span>
                            </div>

                            <div className="d-flex align-items-center">
                                <MessageCircle size={17} className="me-50 text-success" />
                                <span>{item.commentsCount} دیدگاه</span>
                            </div>

                            <div className="d-flex align-items-center">
                                <Star size={17} className="me-50 text-warning" />
                                <span>
                                    {item.newsRate?.avg ?? 0}
                                    {" "}
                                    ({item.newsRate?.count ?? 0})
                                </span>
                            </div>

                            <div className="d-flex align-items-center">
                                <Calendar size={17} className="me-50 text-info" />
                                <span>
                                    {new Date(item.insertDate).toLocaleDateString("fa-IR")}
                                </span>
                            </div>

                        </div>

                        <hr />

                        <Row>

                            <Col md="6">
                                <strong>نویسنده</strong>
                                <div className="text-muted">
                                    {item.addUserFullName &&
                                        item.addUserFullName.toLowerCase() !== "null null"
                                        ? item.addUserFullName
                                        : "نویسنده ناشناس"}
                                </div>
                            </Col>

                            <Col md="6">
                                <strong>لینک کوتاه</strong>
                                <div className="text-muted">
                                    {item.shortLink}
                                </div>
                            </Col>

                        </Row>

                    </Col>

                </Row>
            </CardBody>
        </Card>
    );
}