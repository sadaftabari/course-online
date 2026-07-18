import React from "react";
import { Modal, ModalHeader, ModalBody, Button } from "reactstrap";
import { useNavigate } from "react-router-dom";
import { useCourseGroupDetails } from "../../../utility/hooks/useCourseGroupDetails";

const CourseGroupDetailsModal = ({ open, onClose, selectedGroup }) => {
  const navigate = useNavigate();

  return (
    <Modal isOpen={open} toggle={onClose} size="lg" centered>
      <ModalHeader toggle={onClose}>
        جزئیات گروه دوره
      </ModalHeader>

      <ModalBody>
        {selectedGroup && (
          <div className="d-flex flex-column gap-2">

            {/* Group Header */}
            <div className="d-flex align-items-center gap-2 p-2 border rounded">
              <img
                src={selectedGroup.iconAddress}
                alt="group"
                width="50"
                height="50"
                style={{ objectFit: "contain", borderRadius: "8px" }}
                onError={(e) => {
                  e.target.src = "/icons/courseLevelplaceholder.svg";
                }}
              />

              <div className="d-flex flex-column">
                <strong>{selectedGroup.groupName}</strong>
                <small className="text-muted">
                  ظرفیت: {selectedGroup.groupCapacity}
                </small>
              </div>
            </div>

            {/* Course */}
            <div className="d-flex justify-content-between align-items-center p-2 border rounded">
              <div>
                <div className="text-muted">دوره</div>
                <div>{selectedGroup.courseName}</div>
              </div>

              <Button
                size="sm"
                color="primary"
                onClick={() =>
                  navigate(`/courseDetails/${selectedGroup.courseId}`)

                }
              >
                مشاهده
              </Button>
            </div>

            {/* Teacher */}
            <div className="d-flex justify-content-between align-items-center p-2 border rounded">
              <div>
                <div className="text-muted">مدرس</div>
                <div>{selectedGroup.teacherName}</div>
              </div>

              <Button
                size="sm"
                color="primary"
                onClick={() =>
                  navigate(`/teachers/${selectedGroup.teacherId}`)
                }
              >
                مشاهده
              </Button>
            </div>

          </div>
        )}
      </ModalBody>
    </Modal>
  );
};

export default CourseGroupDetailsModal;