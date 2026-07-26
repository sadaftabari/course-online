import { useState, useMemo } from "react";
import {
  Badge,
  Button,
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
import { useFormik } from "formik";
import * as Yup from "yup";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import useCourseGroups from "../../../utility/hooks/useCourseGroups";
import { useAddScheduleSingle } from "../../../utility/hooks/useAddScheduleSingle";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const validationSchema = Yup.object().shape({
  courseGroupId: Yup.string().required("انتخاب گروه الزامی است"),
  startDate: Yup.mixed().required("تاریخ شروع الزامی است"),
  startTime: Yup.string().required("ساعت شروع الزامی است"),
  endTime: Yup.string()
    .required("ساعت پایان الزامی است")
    .test(
      "is-after-start",
      "ساعت پایان باید بعد از ساعت شروع باشد",
      function (value) {
        const { startTime } = this.parent;
        if (!startTime || !value) return true;
        return value > startTime;
      }
    ),
  weekNumber: Yup.number()
    .typeError("شماره هفته باید عدد باشد")
    .required("شماره هفته الزامی است")
    .positive("شماره هفته باید بزرگ‌تر از صفر باشد")
    .integer("شماره هفته باید عدد صحیح باشد"),
  rowEffect: Yup.number()
    .typeError("مقدار باید عدد باشد")
    .required("این فیلد الزامی است")
    .positive("مقدار باید بزرگ‌تر از صفر باشد")
    .integer("مقدار باید عدد صحیح باشد")
});

export default function CourseSchedule({ schedules, courseId }) {
  const [modalOpen, setModalOpen] = useState(false);
const navigate = useNavigate();
  const { data: groupsData } = useCourseGroups({
    pageNumber: 1,
    rowsOfPage: 10000000000,
    query: undefined
  });

  const courseGroups = useMemo(() => {
    const allGroups = groupsData?.courseGroupDtos || [];
    if (!courseId) return allGroups;
    return allGroups.filter(g => g.CourseId === courseId);
  }, [groupsData, courseId]);

  const { mutate: createSchedule, isPending } = useAddScheduleSingle();

  const formik = useFormik({
    initialValues: {
      courseGroupId: "",
      startDate: "",
      startTime: "",
      endTime: "",
      weekNumber: "",
      rowEffect: ""
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      const payload = {
        courseGroupId: values.courseGroupId,
        startDate: new Date(values.startDate).toISOString(),
        startTime: values.startTime,
        endTime: values.endTime,
        weekNumber: Number(values.weekNumber),
        rowEffect: Number(values.rowEffect)
      };

      createSchedule(
        {
          currentCurseId: courseId,
          data: payload
        },
        {
          onSuccess: () => {
            resetForm();
            setModalOpen(false);
            toast.success("جلسه با موفقیت اضافه شد");
          }
        }
      );
    }
  });

  const toggleModal = () => {
    if (modalOpen) {
      formik.resetForm();
    }
    setModalOpen(!modalOpen);
  };

  const handleDateChange = dateObject => {
    formik.setFieldValue("startDate", dateObject ? dateObject.toDate() : "");
  };

  return (
    <div>
      <div className="d-flex justify-content-end mb-3">
        <Button color="primary" onClick={toggleModal}>
          + افزودن جلسه
        </Button>
      </div>

      {/* لیست جلسات */}
      {!schedules || schedules.length === 0 ? (
        <div className="text-center text-muted py-3">
          هنوز هیچ جلسه‌ای برای این دوره ثبت نشده است
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
        {schedules.map(s => (
  <div
    key={s.id}
    className="border rounded p-3 d-flex justify-content-between align-items-center"
  >
    <div>
      <h6 className="mb-1">{s.coursegroup.groupName}</h6>
      <div className="text-muted small">
        📅 {new Date(s.startDate).toLocaleDateString("fa-IR")}
      </div>
      <div className="text-muted small">
        ⏰ {s.startTime} - {s.endTime}
      </div>
    </div>
    <div className="d-flex align-items-center gap-2">
      {/* <Badge color={s.AP ? "success" : "danger"}>
        {s.AP ? "برگزار شده" : "لغو شده"}
      </Badge> */}
      <Button
        size="sm"
        color="info"
        outline
        onClick={() => navigate(`/session/${s.id}/homeworks`)}
      >
        لیست تکالیف
      </Button>
    </div>
  </div>
))}
        </div>
      )}

      <Modal isOpen={modalOpen} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>افزودن جلسه جدید</ModalHeader>
        <Form onSubmit={formik.handleSubmit}>
          <ModalBody>
            <FormGroup>
              <Label for="courseGroupId">انتخاب گروه</Label>
              <Input
                type="select"
                id="courseGroupId"
                name="courseGroupId"
                value={formik.values.courseGroupId}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                invalid={formik.touched.courseGroupId && !!formik.errors.courseGroupId}
              >
                <option value="" disabled>
                  یک گروه انتخاب کنید
                </option>
                {courseGroups.map(group => (
                  <option key={group.id} value={group.id}>
                    {group.groupName}
                  </option>
                ))}
              </Input>
              {formik.touched.courseGroupId && formik.errors.courseGroupId && (
                <FormFeedback>{formik.errors.courseGroupId}</FormFeedback>
              )}
              {courseGroups.length === 0 && (
                <small className="text-muted d-block mt-1">
                  هیچ گروهی برای این دوره یافت نشد
                </small>
              )}
            </FormGroup>

            <FormGroup>
              <Label for="startDate">تاریخ شروع</Label>
              <DatePicker
                calendar={persian}
                locale={persian_fa}
                value={formik.values.startDate}
                onChange={handleDateChange}
                onClose={() => formik.setFieldTouched("startDate", true)}
                inputClass={`form-control ${
                  formik.touched.startDate && formik.errors.startDate ? "is-invalid" : ""
                }`}
                calendarPosition="bottom-right"
                placeholder="انتخاب تاریخ"
                containerStyle={{ width: "100%" }}
              />
              {formik.touched.startDate && formik.errors.startDate && (
                <div className="invalid-feedback d-block">{formik.errors.startDate}</div>
              )}
            </FormGroup>

            <FormGroup>
              <Label for="startTime">ساعت شروع</Label>
              <Input
                type="time"
                id="startTime"
                name="startTime"
                value={formik.values.startTime}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                invalid={formik.touched.startTime && !!formik.errors.startTime}
              />
              {formik.touched.startTime && formik.errors.startTime && (
                <FormFeedback>{formik.errors.startTime}</FormFeedback>
              )}
            </FormGroup>

            <FormGroup>
              <Label for="endTime">ساعت پایان</Label>
              <Input
                type="time"
                id="endTime"
                name="endTime"
                value={formik.values.endTime}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                invalid={formik.touched.endTime && !!formik.errors.endTime}
              />
              {formik.touched.endTime && formik.errors.endTime && (
                <FormFeedback>{formik.errors.endTime}</FormFeedback>
              )}
            </FormGroup>

            <FormGroup>
              <Label for="weekNumber">شماره هفته</Label>
              <Input
                type="text"
                inputMode="numeric"
                id="weekNumber"
                name="weekNumber"
                value={formik.values.weekNumber}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                invalid={formik.touched.weekNumber && !!formik.errors.weekNumber}
              />
              {formik.touched.weekNumber && formik.errors.weekNumber && (
                <FormFeedback>{formik.errors.weekNumber}</FormFeedback>
              )}
            </FormGroup>

            <FormGroup>
              <Label for="rowEffect">تعداد ردیف تأثیرگذار (rowEffect)</Label>
              <Input
                type="text"
                inputMode="numeric"
                id="rowEffect"
                name="rowEffect"
                value={formik.values.rowEffect}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                invalid={formik.touched.rowEffect && !!formik.errors.rowEffect}
              />
              {formik.touched.rowEffect && formik.errors.rowEffect && (
                <FormFeedback>{formik.errors.rowEffect}</FormFeedback>
              )}
            </FormGroup>
          </ModalBody>

          <ModalFooter>
            <Button color="secondary" onClick={toggleModal} type="button">
              انصراف
            </Button>
            <Button color="primary" type="submit" disabled={isPending}>
              {isPending ? "در حال ثبت..." : "ثبت جلسه"}
            </Button>
          </ModalFooter>
        </Form>
      </Modal>
    </div>
  );
}