// ** React Imports
import { Fragment, useState, useEffect, useMemo, useRef } from 'react'
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import Stepper from 'bs-stepper'
import 'bs-stepper/dist/css/bs-stepper.min.css'
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import { Check } from 'react-feather'

import {
  Row,
  Col,
  Input,
  Label,
  Button,
  Modal,
  ModalBody,
  ModalHeader,
  ModalFooter,
} from 'reactstrap'
import { useCourseCreate } from '../../../utility/hooks/useCourseCreate'
import { generateCourseDescription } from '../../../services/generateWithAI';
import toast from 'react-hot-toast';

// ** تبدیل مقدار DateObject شمسی (خروجی DatePicker) به رشته ISO میلادی برای ارسال به بک‌اند
const toGregorianISO = (dateObject) => {
  if (!dateObject) return "";
  try {
    const jsDate = dateObject?.toDate ? dateObject.toDate() : new Date(dateObject);
    return jsDate.toISOString();
  } catch (err) {
    return "";
  }
};

// ** تبدیل رشته ISO میلادی به یک Date معمولی جاوااسکریپت.
// عمدا از new DateObject(...) اینجا استفاده نمی‌کنیم: چون این فایل و
// react-multi-date-picker می‌تونن دو نسخه‌ی جدا از react-date-object رو
// بارگذاری کرده باشن، و instance ساخته‌شده با نسخه‌ی ما برای DatePicker
// "غریبه" حساب میشه (خطای "attempted to get private field on non-instance").
// با دادن یک Date خام، خود DatePicker با نسخه‌ی داخلی خودش DateObject می‌سازه.
const toPersianDateObject = (isoString) => {
  if (!isoString) return "";
  const jsDate = new Date(isoString);
  return isNaN(jsDate.getTime()) ? "" : jsDate;
};

const quillFormats = [
  "header",
  "bold",
  "italic",
  "underline",
  "color",
  "background",
  "list",
  "bullet",
  "link",
  "image"
];

const stepFieldsMap = {
  0: ['Title', 'TeacherId', 'CourseTypeId', 'CourseLvlId'],
  1: ['TremId', 'ClassId', 'Capacity', 'Cost', 'SessionNumber', 'CurrentCoursePaymentNumber'],
  2: ['UniqeUrlString', 'ShortLink', 'GoogleTitle', 'GoogleSchema'],
  3: ['Describe', 'MiniDescribe', 'inputFile', 'StartTime', 'EndTime']
}

const steps = [
  { title: 'اطلاعات اصلی', subtitle: 'عنوان، مدرس و وضعیت' },
  { title: 'جزئیات دوره', subtitle: 'ترم، کلاس، ظرفیت و قیمت' },
  { title: 'لینک و سئو', subtitle: 'لینک یکتا و اطلاعات گوگل' },
  { title: 'توضیحات و زمان‌بندی', subtitle: 'توضیح، تصویر و تاریخ' }
]

const EditCourseModalForm = ({
  data,
  course,
  setFieldValue,
  isSubmitting,
  values,
  errors,
  touched,
  setTouched,
  validateForm,
  handleModal
}) => {
  const [aiLoading, setAiLoading] = useState(false);
  const [aiLoadingMini, setAiLoadingMini] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const stepperRef = useRef(null);
  const stepperInstance = useRef(null);

  useEffect(() => {
    stepperInstance.current = new Stepper(stepperRef.current, {
      linear: false,
      animation: true
    });

    return () => {
      if (stepperInstance.current) stepperInstance.current.destroy();
    }
  }, []);

  const handleGenerateDescribe = async () => {
    if (!values.Title) {
      toast.error("اول عنوان دوره را وارد کنید");
      return;
    }
    try {
      setAiLoading(true);
      const text = await generateCourseDescription(values.Title, "full");
      setFieldValue("Describe", text);
    } catch (err) {
      toast.error("خطا در تولید توضیحات");
    } finally {
      setAiLoading(false);
    }
  };

  const handleGenerateMiniDescribe = async () => {
    if (!values.Title) {
      toast.error("اول عنوان دوره را وارد کنید");
      return;
    }
    try {
      setAiLoadingMini(true);
      const text = await generateCourseDescription(values.Title, "mini");
      setFieldValue("MiniDescribe", text);
    } catch (err) {
      toast.error("خطا در تولید توضیح کوتاه");
    } finally {
      setAiLoadingMini(false);
    }
  };

  const handleNext = async () => {
    const formErrors = await validateForm();
    const currentFields = stepFieldsMap[activeStep];
    const hasError = currentFields.some(field => formErrors[field]);

    if (hasError) {
      const touchedFields = {};
      currentFields.forEach(field => { touchedFields[field] = true });
      setTouched({ ...touched, ...touchedFields });
      toast.error("لطفا فیلدهای الزامی این مرحله را تکمیل کنید");
      return;
    }

    const nextStep = activeStep + 1;
    setActiveStep(nextStep);
    stepperInstance.current.next();
  };

  const handlePrev = () => {
    const prevStep = activeStep - 1;
    setActiveStep(prevStep);
    stepperInstance.current.previous();
  };

  const isLastStep = activeStep === steps.length - 1;

  const quillModules = useMemo(() => ({
    toolbar: {
      container: [
        [{ header: [1, 2, 3, false] }],
        ["bold", "italic", "underline"],
        [{ color: [] }, { background: [] }],
        [{ list: "ordered" }, { list: "bullet" }],
        ["link", "image"],
        ["clean"],
      ],
      handlers: {
        image: function () {
          const input = document.createElement("input");
          input.setAttribute("type", "file");
          input.setAttribute("accept", "image/*");
          input.click();

          const quill = this.quill;

          input.onchange = () => {
            const file = input.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = () => {
              const range = quill.getSelection(true);
              quill.insertEmbed(range.index, "image", reader.result);
              quill.setSelection(range.index + 1);
            };
            reader.readAsDataURL(file);
          };
        },
      },
    },
  }), []);

  return (
    <Form>
      <ModalBody>
        <div className='bs-stepper wizard-modern' ref={stepperRef}>
          <div className='bs-stepper-header'>
            {steps.map((step, index) => (
              <Fragment key={index}>
                <div className={`step ${activeStep === index ? 'active' : ''} ${activeStep > index ? 'crossed' : ''}`}>
                  <button type='button' className='step-trigger'>
                    <span className='bs-stepper-circle'>
                      {activeStep > index ? <Check size={16} /> : index + 1}
                    </span>
                    <span className='bs-stepper-label ms-50'>
                      <span className='bs-stepper-title'>{step.title}</span>
                      <span className='bs-stepper-subtitle d-block small text-muted'>{step.subtitle}</span>
                    </span>
                  </button>
                </div>
                {index !== steps.length - 1 && <div className='line' />}
              </Fragment>
            ))}
          </div>

          <div className='bs-stepper-content'>
            {/* مرحله ۱ */}
            <div className={`content ${activeStep === 0 ? 'active dstepper-block' : ''}`}>
              <Row className="g-2">
                <Col md="12">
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
              </Row>
            </div>

            {/* مرحله ۲ */}
            <div className={`content ${activeStep === 1 ? 'active dstepper-block' : ''}`}>
              <Row className="g-2">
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
              </Row>
            </div>

            {/* مرحله ۳ */}
            <div className={`content ${activeStep === 2 ? 'active dstepper-block' : ''}`}>
              <Row className="g-2">
                <Col md="6">
                  <Label>لینک یکتا</Label>
                  <Field name="UniqeUrlString" as={Input} />
                </Col>

                <Col md="6">
                  <Label>لینک کوتاه</Label>
                  <Field name="ShortLink" as={Input} />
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
            </div>

            {/* مرحله ۴ */}
            <div className={`content ${activeStep === 3 ? 'active dstepper-block' : ''}`}>
              <Row className="g-2">
                <Col md='6'>
                  <Label>عکس دوره</Label>
                  <Input
                    type="file"
                    onChange={(event) => {
                      setFieldValue("inputFile", event.currentTarget.files[0]);
                    }}
                  />
                  {course?.imageAddress && !values.inputFile && (
                    <div className="mt-1">
                      <img
                        src={course.imageAddress}
                        alt="عکس فعلی دوره"
                        style={{ maxHeight: 80, borderRadius: 6 }}
                      />
                    </div>
                  )}
                </Col>

                {/*
                  نکته مهم:
                  مقداری که اینجا در Formik ذخیره می‌شه (StartTime/EndTime) همچنان یک
                  DateObject شمسی هست تا DatePicker بتونه درست نمایشش بده.
                  تبدیل نهایی به رشته ISO میلادی، فقط لحظه‌ی ارسال به بک‌اند
                  (در تابع handleEditCourse در کامپوننت CourseHeader) انجام می‌شه.
                */}
                <Col md="6">
                  <Label>شروع دوره</Label>

                  <DatePicker
                    value={values.StartTime}
                    onChange={(date) => setFieldValue("StartTime", date)}
                    calendar={persian}
                    locale={persian_fa}
                    format="YYYY/MM/DD HH:mm"
                    plugins={[<TimePicker position="bottom" />]}
                    inputClass="form-control"
                  />

                  <ErrorMessage
                    name="StartTime"
                    component="div"
                    className="text-danger mt-1"
                  />
                </Col>

                <Col md="6">
                  <Label>پایان دوره</Label>

                  <DatePicker
                    value={values.EndTime}
                    onChange={(date) => setFieldValue("EndTime", date)}
                    calendar={persian}
                    locale={persian_fa}
                    format="YYYY/MM/DD HH:mm"
                    plugins={[<TimePicker position="bottom" />]}
                    inputClass="form-control"
                  />

                  <ErrorMessage
                    name="EndTime"
                    component="div"
                    className="text-danger mt-1"
                  />
                </Col>

                <Col md="12">
                  <div className="d-flex justify-content-between align-items-center">
                    <Label className="mb-0">توضیح کوتاه</Label>
                    <Button type="button" size="sm" color="info" outline disabled={aiLoadingMini} onClick={handleGenerateMiniDescribe}>
                      {aiLoadingMini ? "در حال تولید..." : "✨ تولید با AI"}
                    </Button>
                  </div>
                  <Field name="MiniDescribe" as={Input} />
                </Col>

                <Col md="12">
                  <div className="d-flex justify-content-between align-items-center">
                    <Label className="mb-0">توضیحات</Label>
                    <Button type="button" size="sm" color="info" outline disabled={aiLoading} onClick={handleGenerateDescribe}>
                      {aiLoading ? "در حال تولید..." : "✨ تولید با AI"}
                    </Button>
                  </div>
                  <ReactQuill
                    theme="snow"
                    value={values.Describe}
                    onChange={(value) => setFieldValue("Describe", value)}
                    modules={quillModules}
                    formats={quillFormats}
                    placeholder="توضیحات دوره را وارد کنید..."
                  />
                </Col>
              </Row>
            </div>
          </div>
        </div>
      </ModalBody>

      <ModalFooter>
        <Button type="button" color="secondary" onClick={handleModal}>
          انصراف
        </Button>

        {activeStep > 0 && (
          <Button type="button" color="light" onClick={handlePrev}>
            قبلی
          </Button>
        )}

        {!isLastStep && (
          <Button type="button" color="primary" onClick={handleNext}>
            بعدی
          </Button>
        )}

        {isLastStep && (
          <Button type="submit" color="primary" disabled={isSubmitting}>
            {isSubmitting ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </Button>
        )}
      </ModalFooter>
    </Form>
  );
};

const EditCourseModal = ({ open, handleModal, handleEditCourse, course }) => {

  const { data } = useCourseCreate();

  const validationSchema = Yup.object({
    Title: Yup.string().required("عنوان دوره الزامی است"),
    TeacherId: Yup.string().required("انتخاب مدرس الزامی است"),
    CourseLvlId: Yup.string().required("سطح دوره الزامی است"),
    StartTime: Yup.mixed().required("تاریخ شروع الزامی است"),
    EndTime: Yup.mixed().required("تاریخ پایان الزامی است"),
  });

  // ** initialValues با کلید course بازسازی می‌شن تا هر بار مودال با دوره‌ی جدید باز میشه فرم هم ریست بشه
  const initialValues = useMemo(() => ({
    Title: course?.title || "",
    Describe: course?.describe || "",
    MiniDescribe: course?.miniDescribe || "",
    Capacity: course?.capacity ?? "",
    CourseTypeId: course?.courseTypeId ?? "",
    TeacherId: course?.teacherId ?? "",
    CourseLvlId: course?.courseLvlId ?? "",
    TremId: course?.tremId ?? "",
    ClassId: course?.classId ?? "",
    Cost: course?.cost ?? "",
    SessionNumber: course?.sessionNumber ?? "",
    CurrentCoursePaymentNumber: course?.currentCoursePaymentNumber ?? "",
    UniqeUrlString: course?.uniqeUrlString || "",
    GoogleTitle: course?.googleTitle || "",
    GoogleSchema: course?.googleSchema || "",
    ShortLink: course?.shortLink || "",
    StartTime: toPersianDateObject(course?.startTime),
    EndTime: toPersianDateObject(course?.endTime),
    inputFile: ""
  }), [course]);

  return (
    <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
      <ModalHeader toggle={handleModal}>
        ویرایش دوره
      </ModalHeader>

      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          handleEditCourse({
            ...values,
            StartTime: toGregorianISO(values.StartTime),
            EndTime: toGregorianISO(values.EndTime),
            ImageAddress: values.inputFile instanceof File ? "" : (course?.imageAddress || ""),
          });
        }}
      >
        {({ setFieldValue, isSubmitting, values, errors, touched, setTouched, validateForm }) => (
          <EditCourseModalForm
            data={data}
            course={course}
            setFieldValue={setFieldValue}
            isSubmitting={isSubmitting}
            values={values}
            errors={errors}
            touched={touched}
            setTouched={setTouched}
            validateForm={validateForm}
            handleModal={handleModal}
          />
        )}
      </Formik>
    </Modal>
  );
};

export default EditCourseModal;