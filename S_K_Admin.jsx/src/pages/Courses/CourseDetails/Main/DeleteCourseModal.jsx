import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button
} from "reactstrap";

const DeleteCourseModal = ({
  open,
  handleModal,
  handleDeleteCourse,
  course
}) => {
  return (
    <Modal
      isOpen={open}
      toggle={handleModal}
      backdrop="static"
      centered
    >
      <ModalHeader toggle={handleModal}>
        حذف دوره
      </ModalHeader>

      <ModalBody>
        <p className="mb-0">
          آیا مطمئن هستید که می‌خواهید دوره زیر را حذف کنید؟
        </p>

        <div className="mt-2 p-2 bg-light rounded">
          <strong>{course?.title}</strong>
        </div>

        <p className="text-danger mt-2 mb-0">
          این عملیات قابل بازگشت نیست ❗
        </p>
      </ModalBody>

      <ModalFooter>
        <Button color="secondary" onClick={handleModal}>
          انصراف
        </Button>

        <Button color="danger" onClick={handleDeleteCourse}>
          حذف
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default DeleteCourseModal;