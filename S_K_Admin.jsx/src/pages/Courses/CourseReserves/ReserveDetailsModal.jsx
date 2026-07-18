import { Modal, ModalHeader, ModalBody, Button, Badge } from "reactstrap";
import { useNavigate } from "react-router-dom";

const ReserveDetailsModal = ({ open, onClose, selectedReserve }) => {
    const navigate = useNavigate();

    return (
        <Modal isOpen={open} toggle={onClose} size="lg" centered>
            <ModalHeader toggle={onClose}>
                جزئیات رزرو
            </ModalHeader>

            <ModalBody>
                {selectedReserve && (
                    <div className="d-flex flex-column gap-2">

                        {/* Course */}
                        <div className="d-flex justify-content-between align-items-center p-2 border rounded">
                            <div>
                                <div className="text-muted">دوره</div>
                                <div>{selectedReserve.courseName}</div>
                            </div>

                            <Button
                                size="sm"
                                color="primary"
                                onClick={() =>
                                    navigate(`/courseDetails/${selectedReserve.courseId}`)
                                }
                            >
                                مشاهده
                            </Button>
                        </div>

                        {/* Student */}
                        <div className="d-flex justify-content-between align-items-center p-2 border rounded">
                            <div>
                                <div className="text-muted">دانشجو</div>
                                <div>{selectedReserve.studentName}</div>
                            </div>

                            <Button
                                size="sm"
                                color="primary"
                                onClick={() =>
                                    navigate(`/UserDetails/${selectedReserve.studentId}`)
                                }
                            >
                                مشاهده
                            </Button>
                        </div>

                        {/* Reserve Status */}
                        <div className="d-flex justify-content-between align-items-center p-2 border rounded">
                            <div>
                                <div className="text-muted">وضعیت رزرو</div>

                                <Badge
                                    color={
                                        selectedReserve.accept
                                            ? "light-success"
                                            : "light-warning"
                                    }
                                >
                                    {selectedReserve.accept
                                        ? "تایید شده"
                                        : "در انتظار تایید"}
                                </Badge>
                            </div>
                        </div>

                        {/* Reserve Id */}
                      

                    </div>
                )}
            </ModalBody>
        </Modal>
    );
};

export default ReserveDetailsModal;