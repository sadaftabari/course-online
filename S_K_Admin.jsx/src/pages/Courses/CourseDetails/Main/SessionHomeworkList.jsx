import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Badge,
  Spinner,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  FormGroup,
  Label,
  Input,
  FormFeedback
} from "reactstrap";
import { Plus, BookOpen, Users, Calendar } from "react-feather";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useAddSessionHomeWork } from "../../../../utility/hooks/useAddSessionHomeWork";
import { useGetSessionHomeWork } from "../../../../utility/hooks/useGetSessionHomeWork";

const validationSchema = Yup.object().shape({
  hwTitle: Yup.string().required("عنوان تکلیف الزامی است"),
  hwDescribe: Yup.string().required("توضیحات تکلیف الزامی است")
});

export default function SessionHomeworkList() {
  const { sessionId } = useParams();
  const [modalOpen, setModalOpen] = useState(false);

  const { mutate: createHomeWork, isPending } = useAddSessionHomeWork();
  const {
    data: homeworks,
    isLoading,
    isError
  } = useGetSessionHomeWork(sessionId);

  const formik = useFormik({
    initialValues: {
      hwTitle: "",
      hwDescribe: ""
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      const payload = {
        sessionId,
        hwTitle: values.hwTitle,
        hwDescribe: values.hwDescribe
      };

      createHomeWork(payload, {
        onSuccess: () => {
          resetForm();
          setModalOpen(false);
          toast.success("تکلیف با موفقیت اضافه شد");
        }
      });
    }
  });

  const toggleModal = () => {
    if (modalOpen) {
      formik.resetForm();
    }
    setModalOpen(!modalOpen);
  };

  return (
    <div>
      <Card>
        <CardHeader className="d-flex justify-content-between align-items-center">
          <CardTitle tag="h4" className="mb-0">
            لیست تکالیف
          </CardTitle>
          <Button color="primary" onClick={toggleModal}>
            <Plus size={16} className="me-50" />
            افزودن تکلیف
          </Button>
        </CardHeader>
        <CardBody>
          {isLoading && (
            <div className="text-center py-4">
              <Spinner color="primary" />
            </div>
          )}

          {isError && (
            <div className="text-center text-danger py-3">
              خطا در دریافت لیست تکالیف
            </div>
          )}

          {!isLoading && !isError && (!homeworks || homeworks.length === 0) && (
            <div className="text-center text-muted py-3">
              هنوز تکلیفی برای این جلسه ثبت نشده است
            </div>
          )}

          {!isLoading && !isError && homeworks && homeworks.length > 0 && (
            <div className="d-flex flex-column gap-3">
              {homeworks.map(hw => (
                <Card key={hw.homeWorkId} className="border shadow-none mb-0">
                  <CardBody className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                    <div className="d-flex gap-3">
                      <div
                        className="d-flex align-items-center justify-content-center rounded-circle bg-light-primary"
                        style={{ width: 42, height: 42, flexShrink: 0 }}
                      >
                        <BookOpen size={20} className="text-primary" />
                      </div>

                      <div>
                        <h6 className="mb-1">{hw.hwTitle}</h6>
                        <p className="text-muted mb-2" style={{ maxWidth: 400 }}>
                          {hw.hwDescribe}
                        </p>
                        <div className="d-flex align-items-center flex-wrap gap-3">
                          <div className="d-flex align-items-center text-muted small">
                            <Users size={14} className="me-1" />
                            {hw.groupName}
                          </div>
                          <div className="d-flex align-items-center text-muted small">
                            <Calendar size={14} className="me-1" />
                            {new Date(hw.homeWorkDate).toLocaleDateString("fa-IR")}
                          </div>
                        </div>
                      </div>
                    </div>

                    <Badge color="light-primary" pill>
                      {hw.groupName}
                    </Badge>
                  </CardBody>
                </Card>
              ))}
            </div>
          )}
        </CardBody>
      </Card>

      <Modal isOpen={modalOpen} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>افزودن تکلیف جدید</ModalHeader>
        <Form onSubmit={formik.handleSubmit}>
          <ModalBody>
            <FormGroup>
              <Label for="hwTitle">عنوان تکلیف</Label>
              <Input
                type="text"
                id="hwTitle"
                name="hwTitle"
                value={formik.values.hwTitle}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                invalid={formik.touched.hwTitle && !!formik.errors.hwTitle}
              />
              {formik.touched.hwTitle && formik.errors.hwTitle && (
                <FormFeedback>{formik.errors.hwTitle}</FormFeedback>
              )}
            </FormGroup>

            <FormGroup>
              <Label for="hwDescribe">توضیحات تکلیف</Label>
              <Input
                type="textarea"
                rows="4"
                id="hwDescribe"
                name="hwDescribe"
                value={formik.values.hwDescribe}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                invalid={formik.touched.hwDescribe && !!formik.errors.hwDescribe}
              />
              {formik.touched.hwDescribe && formik.errors.hwDescribe && (
                <FormFeedback>{formik.errors.hwDescribe}</FormFeedback>
              )}
            </FormGroup>
          </ModalBody>

          <ModalFooter>
            <Button color="secondary" onClick={toggleModal} type="button">
              انصراف
            </Button>
            <Button color="primary" type="submit" disabled={isPending}>
              {isPending ? "در حال ثبت..." : "ثبت تکلیف"}
            </Button>
          </ModalFooter>
        </Form>
      </Modal>
    </div>
  );
}