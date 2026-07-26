import {
  Card,
  CardBody,
  Row,
  Col,
  Badge,
  Button,
  Modal,
  ModalHeader,
  ModalBody
} from "reactstrap";
import {
  Mail,
  Phone,
  User,
  Edit,
  Shield,
  CheckCircle,
  Bell
} from "react-feather";
import { useDeleteUser } from "../../../../utility/hooks/useDeleteUser";
import { useUserManagement } from "../../../../utility/hooks/useUserManagement";
import React, { useState } from "react";
import { RolesManageModal } from "./Main/RolesManageModal";
import UserNotifList from "./Main/UserNotifList";

const UserHeader = ({ user }) => {
  if (!user) return null;

  const [rolmodalOpen, setRolModalOpen] = useState(false);
  const [notifModalOpen, setNotifModalOpen] = useState(false);

  const { data: users, isLoading, isError } = useUserManagement();

  return (
    <>
      <Card className="mb-2">
        <div
          className="position-relative"
          style={{
            height: "180px",
            background: "linear-gradient(118deg,#4B3DB8,#7367F0)",
            borderTopLeftRadius: ".428rem",
            borderTopRightRadius: ".428rem"
          }}
        />

        <CardBody>
          <Row className="align-items-end">
            {/* Avatar */}
            <Col
              xl="2"
              lg="3"
              md="4"
              xs="12"
              className="text-center text-md-start"
            >
              <img
                src={
                  user.currentPictureAddress ||
                  "/images/portrait/small/avatar-s-11.jpg"
                }
                alt={user.fName}
                className="rounded-circle border border-4 border-white shadow"
                style={{
                  width: 120,
                  height: 120,
                  marginTop: "-90px",
                  objectFit: "cover"
                }}
              />
            </Col>

            {/* User Info */}
            <Col xl="7" lg="6" md="8" xs="12">
              <div className="mt-1 mt-md-0">
                <h2 className="mb-25">
                  {user.fName} {user.lName}
                </h2>

                <p className="text-muted mb-1">@{user.userName}</p>

                <div className="d-flex flex-wrap gap-1 mb-1">
                  <Badge color={user.active ? "light-success" : "light-danger"}>
                    {user.active ? "فعال" : "غیرفعال"}
                  </Badge>

                  {user?.roles?.map((role) => (
                    <Badge key={role.id} color="light-primary">
                      {role.roleName || role.role}
                    </Badge>
                  ))}
                </div>

                <div className="d-flex flex-wrap gap-2 text-muted">
                  <div className="d-flex align-items-center">
                    <Mail size={15} className="me-50" />
                    {user.gmail}
                  </div>

                  <div className="d-flex align-items-center">
                    <Phone size={15} className="me-50" />
                    {user.phoneNumber}
                  </div>
                </div>
              </div>
            </Col>

            {/* Actions */}
            <Col xl="3" lg="3" xs="12" className="text-lg-end mt-2 mt-lg-0">
              <div className="d-flex flex-wrap gap-1 justify-content-lg-end">
                <Button outline color="success" onClick={() => setRolModalOpen(true)}>
                  <Shield size={15} className="me-50" />
                  مدیریت نقش
                </Button>

                <Button outline color="primary" onClick={() => setNotifModalOpen(true)}>
                  <Bell size={15} className="me-50" />
                  ارسال اعلان
                </Button>
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>

      <RolesManageModal
        modalOpen={rolmodalOpen}
        setModalOpen={setRolModalOpen}
        users={users}
        userId={user.id}
      />

      <Modal
        isOpen={notifModalOpen}
        toggle={() => setNotifModalOpen(false)}
        centered
      >
        <ModalHeader toggle={() => setNotifModalOpen(false)}>
          ارسال اعلان برای {user.fName} {user.lName}
        </ModalHeader>
        <ModalBody>
          <UserNotifList
            userId={user.id}
            onSent={() => setNotifModalOpen(false)}
          />
        </ModalBody>
      </Modal>
    </>
  );
};

export default UserHeader;