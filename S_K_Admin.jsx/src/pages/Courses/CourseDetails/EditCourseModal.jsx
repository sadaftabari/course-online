import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Label,
  Row,
  Col
} from "reactstrap";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useCourseCreate } from "../../../utility/hooks/useCourseCreate";
import * as Yup from "yup";


const EditCourseModal = ({
  open,
  handleModal,
  handleEditCourse,
  course
}) => {

  const validationSchema = Yup.object({
    Title: Yup.string().required("عنوان دوره الزامی است"),

    TeacherId: Yup.string().required("انتخاب مدرس الزامی است"),
    CourseLvlId: Yup.string().required("سطح دوره الزامی است"),

    StartTime: Yup.string().required("تاریخ شروع الزامی است"),
    EndTime: Yup.string().required("تاریخ پایان الزامی است"),

  });
  const { data } = useCourseCreate();

  return (
    <Modal
      isOpen={open}
      toggle={handleModal}
      className="modal-lg"
      backdrop="static"
    >
      <ModalHeader toggle={handleModal}>
        ویرایش دوره
      </ModalHeader>

      <Formik
        enableReinitialize
        initialValues={{
          Title: course?.title || "",
          Describe: course?.describe || "",
          MiniDescribe: course?.miniDescribe || "",

          Capacity: course?.capacity || "",

          CourseTypeId: course?.courseTypeId || "",
          CourseLvlId: course?.courseLvlId || "",
          TeacherId: course?.teacherId || "",
          TremId: course?.tremId || "",
          ClassId: course?.classId || "",

          Cost: course?.cost || "",

          SessionNumber: course?.sessionNumber || "",
          CurrentCoursePaymentNumber: course?.currentCoursePaymentNumber || "",

          UniqeUrlString: course?.uniqeUrlString || "",
          ShortLink: course?.shortLink || "",

          GoogleTitle: course?.googleTitle || "",
          GoogleSchema: course?.googleSchema || "",

          StartTime: course?.startTime ? course.startTime.slice(0, 16) : "",
          EndTime: course?.endTime ? course.endTime.slice(0, 16) : "",

          inputFile: ""
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          console.log("SUBMIT FIRED", values);
          handleEditCourse(values);
        }}
      >
        {({ setFieldValue }) => (
          <Form>
            <ModalBody>
              <Row className="g-2">
                <Col md='6' >
                  <Label>عکس دوره</Label>
                  <Input
                    type="file"
                    onChange={(event) => {
                      setFieldValue("inputFile", event.currentTarget.files[0]);
                    }}
                  />
                </Col>

                <Col md="6">
                  <Label>عنوان دوره</Label>
                  <Field name="Title" as={Input} />
                  <ErrorMessage name="Title" component="div" className="text-danger mt-1 small" />

                </Col>

                <Col md="6">
                  <Label>مدرس</Label>
                  <Field name="TeacherId" as={Input} type="select">
                    <option value="">انتخاب مدرس</option>
                    {data?.teachers?.map(item => (
                      <option key={item.teacherId} value={item.teacherId}>
                        {item.fullName}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage name="TeacherId" component="div" className="text-danger mt-1 small" />

                </Col>

                <Col md="6">
                  <Label>نوع دوره</Label>
                  <Field name="CourseTypeId" as={Input} type="select">
                    <option value="">انتخاب نوع</option>
                    {data?.courseTypeDtos?.map(item => (
                      <option key={item.id} value={item.id}>
                        {item.typeName}
                      </option>
                    ))}
                  </Field>
                 
                </Col>

                <Col md="6">
                  <Label>سطح دوره</Label>
                  <Field name="CourseLvlId" as={Input} type="select">
                    <option value="">انتخاب سطح</option>
                    {data?.courseLevelDtos?.map(item => (
                      <option key={item.id} value={item.id}>
                        {item.levelName}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage name="CourseLvlId" component="div" className="text-danger mt-1 small" />

                </Col>

                <Col md="6">
                  <Label>ترم</Label>
                  <Field name="TremId" as={Input} type="select">
                    <option value="">انتخاب ترم</option>
                    {data?.termDtos?.map(item => (
                      <option key={item.id} value={item.id}>
                        {item.termName}
                      </option>
                    ))}
                  </Field>
                </Col>

                <Col md="6">
                  <Label>کلاس</Label>
                  <Field name="ClassId" as={Input} type="select">
                    <option value="">انتخاب کلاس</option>
                    {data?.classRoomDtos?.map(item => (
                      <option key={item.id} value={item.id}>
                        {item.classRoomName}
                      </option>
                    ))}
                  </Field>
                </Col>

                <Col md="6">
                  <Label>ظرفیت</Label>
                  <Field name="Capacity" as={Input} type="number" />
                </Col>

                <Col md="6">
                  <Label>قیمت</Label>
                  <Field name="Cost" as={Input} type="number" />
                </Col>

                <Col md="6">
                  <Label>تعداد جلسات</Label>
                  <Field name="SessionNumber" as={Input} />
                </Col>

                <Col md="6">
                  <Label>شماره پرداخت</Label>
                  <Field name="CurrentCoursePaymentNumber" as={Input} type="number" />
                </Col>

                <Col md="6">
                  <Label>لینک یکتا</Label>
                  <Field name="UniqeUrlString" as={Input} />
                </Col>

                <Col md="6">
                  <Label>لینک کوتاه</Label>
                  <Field name="ShortLink" as={Input} />
                </Col>

                <Col md="6">
                  <Label>شروع دوره</Label>
                  <Field name="StartTime" as={Input} type="datetime-local" />
                  <ErrorMessage
                    name="StartTime"
                    component="div"
                    className="text-danger mt-1"
                  />
                </Col>

                <Col md="6">
                  <Label>پایان دوره</Label>
                  <Field name="EndTime" as={Input} type="datetime-local" />
                  <ErrorMessage
                    name="EndTime"
                    component="div"
                    className="text-danger mt-1"
                  />
                </Col>

                <Col md="12">
                  <Label>توضیح کوتاه</Label>
                  <Field name="MiniDescribe" as={Input} />
                </Col>

                <Col md="12">
                  <Label>توضیحات</Label>
                  <Field name="Describe" as={Input} type="textarea" rows={4} />
                </Col>

                <Col md="6">
                  <Label>Google Title</Label>
                  <Field name="GoogleTitle" as={Input} />
                </Col>

                <Col md="6">
                  <Label>Google Schema</Label>
                  <Field name="GoogleSchema" as={Input} />
                </Col>

              </Row>
            </ModalBody>

            <ModalFooter>
              <Button type="button" color="secondary" onClick={handleModal}>
                انصراف
              </Button>

              <Button type="submit" color="primary">
                ثبت دوره
              </Button>
            </ModalFooter>
          </Form>
        )}
      </Formik>
    </Modal>
  );
};
export default EditCourseModal;