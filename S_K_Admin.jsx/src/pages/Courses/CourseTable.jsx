// ** React Imports
import { Fragment, useState, forwardRef, useEffect, useMemo, useRef } from 'react'
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import Stepper from 'bs-stepper'
import 'bs-stepper/dist/css/bs-stepper.min.css'
import DatePicker from "react-multi-date-picker";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import gregorian from "react-date-object/calendars/gregorian";
import gregorian_en from "react-date-object/locales/gregorian_en";
import TimePicker from "react-multi-date-picker/plugins/time_picker";
import ReactPaginate from 'react-paginate'
import DataTable from 'react-data-table-component'
import { ChevronDown, Share, Printer, FileText, File, Grid, Copy, Plus, X, MoreVertical, Archive, Trash, Edit, Eye, Check } from 'react-feather'

import {
  Row,
  Col,
  Card,
  CardBody,
  Modal,
  Input,
  Label,
  Button,
  CardTitle,
  ModalBody,
  ModalHeader,
  ModalFooter,
  CardHeader,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
  UncontrolledButtonDropdown,
  UncontrolledDropdown
} from 'reactstrap'
import { useCourseCreate } from '../../utility/hooks/useCourseCreate'
import { useCreateCourse } from '../../utility/hooks/useCreateCourse';
import useCourseList from '../../utility/hooks/useCourseList'
import { SuccessModal } from './SuccessModal';
import { generateCourseDescription } from '../../services/generateWithAI';
import toast from 'react-hot-toast';



const toGregorianISO = (dateObject) => {
  if (!dateObject) return "";
  try {
    // dateObject می‌تونه یک instance از DateObject باشه (چیزی که DatePicker برمی‌گردونه)
    const jsDate = dateObject?.toDate ? dateObject.toDate() : new Date(dateObject);
    return jsDate.toISOString();
  } catch (err) {
    return "";
  }
};

// یک رشته ISO میلادی که از بک‌اند اومده رو برای نمایش به شمسی تبدیل می‌کنه
const toJalaliDisplay = (isoString, withTime = false) => {
  if (!isoString) return "-";
  try {
    const jalaliDate = new DateObject({
      date: new Date(isoString),
      calendar: gregorian,
      locale: gregorian_en,
    }).convert(persian, persian_fa);

    return jalaliDate.format(withTime ? "YYYY/MM/DD HH:mm" : "YYYY/MM/DD");
  } catch (err) {
    return "-";
  }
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
const statusObj = {
  active: { title: 'فعال', color: 'light-success' },
  inactive: { title: 'غیرفعال', color: 'light-danger' }
}

const stepFieldsMap = {
  0: ['Title', 'TeacherId', 'StatusId', 'CourseTypeId', 'CourseLvlId'],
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

const AddNewModalForm = ({
  data,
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
                  <Label>وضعیت دوره</Label>
                  <Field name="StatusId" as={Input} type="select">
                    <option value="">انتخاب وضعیت</option>
                    {data?.statusDtos?.map(item => (
                      <option key={item.id} value={item.id}>
                        {item.statusName}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage name="StatusId" component="div" className="text-danger mt-1 small" />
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
                <Col md='6' >
                  <Label>عکس دوره</Label>
                  <Input
                    type="file"
                    onChange={(event) => {
                      setFieldValue("inputFile", event.currentTarget.files[0]);
                    }}
                  />
                </Col>

                {/*
                  نکته مهم:
                  مقداری که اینجا در Formik ذخیره می‌شه (StartTime/EndTime) همچنان یک
                  DateObject شمسی هست تا DatePicker بتونه درست نمایشش بده.
                  تبدیل نهایی به رشته ISO میلادی، فقط لحظه‌ی ارسال به بک‌اند
                  (در تابع handleAddCourse در کامپوننت CourseTable) انجام می‌شه.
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
            {isSubmitting ? "در حال تایید..." : "ثبت دوره"}
          </Button>
        )}
      </ModalFooter>
    </Form>
  );
};

const AddNewModal = ({ open, handleModal, handleAddCourse }) => {

  const { data } = useCourseCreate();

  const validationSchema = Yup.object({
    Title: Yup.string().required("عنوان دوره الزامی است"),
    TeacherId: Yup.string().required("انتخاب مدرس الزامی است"),
    StatusId: Yup.string().required("وضعیت دوره الزامی است"),
    CourseLvlId: Yup.string().required("سطح دوره الزامی است"),
    StartTime: Yup.mixed().required("تاریخ شروع الزامی است"),
    EndTime: Yup.mixed().required("تاریخ پایان الزامی است"),
  });

  return (
    <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
      <ModalHeader toggle={handleModal}>
        ساخت دوره جدید
      </ModalHeader>

      <Formik
        initialValues={{
          Title: "",
          Describe: "",
          MiniDescribe: "",
          Capacity: "",
          CourseTypeId: "",
          TeacherId: "",
          CourseLvlId: "",
          TremId: "",
          ClassId: "",
          Cost: "",
          SessionNumber: "",
          CurrentCoursePaymentNumber: "",
          UniqeUrlString: "",
          GoogleTitle: "",
          GoogleSchema: "",
          ShortLink: "",
          StartTime: "",
          EndTime: "",
          inputFile: "",
          StatusId: ""
        }}
        validationSchema={validationSchema}
        onSubmit={handleAddCourse}
      >
        {({ setFieldValue, isSubmitting, values, errors, touched, setTouched, validateForm }) => (
          <AddNewModalForm
            data={data}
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

// بقیه CourseTable بدون تغییر باقی می‌مونه...
// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef((props, ref) => (
  <div className='form-check'>
    <Input type='checkbox' ref={ref} {...props} />
  </div>
))

const CourseTable = () => {
  const [modal, setModal] = useState(false)

  const [pageNumber, setPageNumber] = useState(1)
  const [rowsOfPage, setRowsOfPage] = useState(10)
  const [searchValue, setSearchValue] = useState('')
  const [query, setQuery] = useState('')

  const debounceRef = useRef(null)

  const navigate = useNavigate();

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)

    debounceRef.current = setTimeout(() => {
      setQuery(searchValue)
      setPageNumber(1)
    }, 500)

    return () => clearTimeout(debounceRef.current)
  }, [searchValue])

  const { data: apiData, isLoading, isFetching } = useCourseList({
    PageNumber: pageNumber,
    RowsOfPage: rowsOfPage,
    Query: query
  })

  const columns = [
    {
      name: 'نام دوره',
      selector: row => row.title,
      sortable: true
    },
    {
      name: 'مدرس',
      selector: row => row.teacherFullName,
      sortable: true
    },
    {
      name: 'قیمت',
      selector: row => row.cost,
      sortable: true,
      cell: row => `${row.cost?.toLocaleString() ?? 0} تومان`
    },
    {
      name: 'ظرفیت',
      selector: row => row.capacity,
      sortable: true
    },
    {
      name: 'تاریخ شروع',
      // مرتب‌سازی روی مقدار خام میلادی انجام میشه که قابل مقایسه‌ست
      selector: row => row.startDateRaw,
      sortable: true,
      // نمایش به کاربر به‌صورت شمسی
      cell: row => row.startDateJalali
    },
    {
      name: 'وضعیت',
      selector: row => row.statusKey,
      cell: row => (
        <span className={`badge bg-${statusObj[row.statusKey]?.color || 'light-secondary'}`}>
          {statusObj[row.statusKey]?.title || 'نامشخص'}
        </span>
      )
    },
    {
      name: 'عملیات',
      allowOverflow: true,
      cell: (row) => {
        return (
          <div className='d-flex align-items-center gap-1'>
            <Button
              color="link"
              className="p-0"
              onClick={() => navigate(`/courseDetails/${row.id}`)}
            >
              <Eye size={16} />
            </Button>
          </div>
        )
      }
    }
  ]

  const tableData = useMemo(() => (
    apiData?.courseDtos?.map(course => ({
      id: course.courseId,
      title: course.title,
      teacherFullName: course.fullName
        || `${course.teacher?.fName || ''} ${course.teacher?.lName || ''}`.trim(),
      email: course.teacher?.gmail || '',
      capacity: course.capacity,
      cost: course.cost,
      // مقدار خام میلادی (برای مرتب‌سازی و ارسال احتمالی به جاهای دیگر)
      startDateRaw: course.startTime,
      // مقدار نمایشی شمسی (برای کاربر)
      startDateJalali: toJalaliDisplay(course.startTime),
      statusKey: course.active ? 'active' : 'inactive'
    })) || []
  ), [apiData])

  const totalCount = apiData?.totalCount ?? tableData.length

  const { mutate: createCourse } = useCreateCourse();
  const handleModal = () => setModal(!modal)
  const handleAddCourse = (values) => {
    const formData = new FormData();

    formData.append("Title", values.Title);
    formData.append("Describe", values.Describe);
    formData.append("MiniDescribe", values.MiniDescribe);
    formData.append("Capacity", Number(values.Capacity));
    formData.append("CourseTypeId", values.CourseTypeId);
    formData.append("SessionNumber", values.SessionNumber);
    formData.append("CourseStatusId", values.StatusId);
    formData.append("CurrentCoursePaymentNumber", Number(values.CurrentCoursePaymentNumber));
    formData.append("TremId", values.TremId);
    formData.append("ClassId", values.ClassId);
    formData.append("CourseLvlId", values.CourseLvlId);
    formData.append("TeacherId", values.TeacherId);
    formData.append("Cost", Number(values.Cost));
    formData.append("UniqeUrlString", values.UniqeUrlString);
    formData.append("StartTime", toGregorianISO(values.StartTime));
    formData.append("EndTime", toGregorianISO(values.EndTime));
    formData.append("GoogleSchema", values.GoogleSchema);
    formData.append("GoogleTitle", values.GoogleTitle);
    formData.append("ShortLink", values.ShortLink);
    formData.append("Image", values.inputFile);
    formData.append("ImageAddress", "");
    formData.append("TumbImageAddress", "");

    createCourse(formData, {
      onSuccess: () => {
        handleModal();
      },
    });
  };

  const handleFilter = e => {
    setSearchValue(e.target.value)
  }

  const handlePagination = page => {
    setPageNumber(page.selected + 1)
  }

  const pageCount = Math.ceil((totalCount || 0) / rowsOfPage) || 1

  const CustomPagination = () => (
    <ReactPaginate
      previousLabel=''
      nextLabel=''
      forcePage={pageNumber - 1}
      onPageChange={handlePagination}
      pageCount={pageCount}
      breakLabel='...'
      pageRangeDisplayed={2}
      marginPagesDisplayed={2}
      activeClassName='active'
      pageClassName='page-item'
      breakClassName='page-item'
      nextLinkClassName='page-link'
      pageLinkClassName='page-link'
      breakLinkClassName='page-link'
      previousLinkClassName='page-link'
      nextClassName='page-item next-item'
      previousClassName='page-item prev-item'
      containerClassName='pagination react-paginate separated-pagination pagination-sm justify-content-end pe-1 mt-1'
    />
  )

  function convertArrayOfObjectsToCSV(array) {
    let result

    const columnDelimiter = ','
    const lineDelimiter = '\n'
    const keys = tableData.length ? Object.keys(tableData[0]) : []
    result = ''
    result += keys.join(columnDelimiter)
    result += lineDelimiter

    array.forEach(item => {
      let ctr = 0
      keys.forEach(key => {
        if (ctr > 0) result += columnDelimiter
        result += item[key]
        ctr++
      })
      result += lineDelimiter
    })

    return result
  }

  function downloadCSV(array) {
    const link = document.createElement('a')
    let csv = convertArrayOfObjectsToCSV(array)
    if (csv === null) return

    const filename = 'export.csv'

    if (!csv.match(/^data:text\/csv/i)) {
      csv = `data:text/csv;charset=utf-8,${csv}`
    }

    link.setAttribute('href', encodeURI(csv))
    link.setAttribute('download', filename)
    link.click()
  }

  return (
    <Fragment>
      <Card>
        <CardHeader className='flex-md-row flex-column align-md-items-center align-items-start border-bottom'>
          <CardTitle tag='h4'>لیست دوره‌ها</CardTitle>
          <div className='d-flex mt-md-0 mt-1'>
            <UncontrolledButtonDropdown>
              <DropdownToggle color='secondary' caret outline>
                <Share size={15} />
                <span className='align-middle ms-50'>Export</span>
              </DropdownToggle>
              <DropdownMenu>
                <DropdownItem className='w-100'>
                  <Printer size={15} />
                  <span className='align-middle ms-50'>Print</span>
                </DropdownItem>
                <DropdownItem className='w-100' onClick={() => downloadCSV(tableData)}>
                  <FileText size={15} />
                  <span className='align-middle ms-50'>CSV</span>
                </DropdownItem>
                <DropdownItem className='w-100'>
                  <Grid size={15} />
                  <span className='align-middle ms-50'>Excel</span>
                </DropdownItem>
                <DropdownItem className='w-100'>
                  <File size={15} />
                  <span className='align-middle ms-50'>PDF</span>
                </DropdownItem>
                <DropdownItem className='w-100'>
                  <Copy size={15} />
                  <span className='align-middle ms-50'>Copy</span>
                </DropdownItem>
              </DropdownMenu>
            </UncontrolledButtonDropdown>
            <Button className='ms-2' color='primary' onClick={handleModal}>
              <Plus size={15} />
              <span className='align-middle ms-50'>افزودن دوره </span>
            </Button>
          </div>
        </CardHeader>
        <Row className='justify-content-end mx-0'>
          <Col className='d-flex align-items-center justify-content-end mt-1' md='6' sm='12'>
            <Label className='me-1' for='search-input'>
              Search
            </Label>
            <Input
              className='dataTable-filter mb-50'
              type='text'
              bsSize='sm'
              id='search-input'
              value={searchValue}
              onChange={handleFilter}
            />
          </Col>
        </Row>
        <div className='react-dataTable react-dataTable-selectable-rows'>
          <DataTable
            noHeader
            pagination
            paginationServer
            selectableRows
            columns={columns}
            paginationTotalRows={totalCount}
            paginationPerPage={rowsOfPage}
            progressPending={isLoading || isFetching}
            className='react-dataTable'
            sortIcon={<ChevronDown size={10} />}
            paginationComponent={CustomPagination}
            paginationDefaultPage={pageNumber - 1}
            selectableRowsComponent={BootstrapCheckbox}
            data={tableData} />
        </div>
      </Card>
      <AddNewModal open={modal} handleModal={handleModal} handleAddCourse={handleAddCourse} />
    </Fragment>
  )
}

export default CourseTable