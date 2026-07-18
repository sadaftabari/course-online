import React from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  Button,
  Input,
  Label,
  FormGroup
} from "reactstrap";
import { Formik, Form } from "formik";
import { useCourseAssistance } from "../../../../utility/hooks/useCourseAssistance";

export default function AssistanceWorkModal({
  isOpen,
  toggle,
  mode,
  data,
  assistanceId,
  onSubmit
}) {


  const { data: assistances } = useCourseAssistance();

  return (
    <Modal isOpen={isOpen} toggle={toggle} centered size="lg">
      <ModalHeader toggle={toggle}>
        {mode === "add"
          ? "افزودن وظیفه"
          : "ویرایش وظیفه"}
      </ModalHeader>

      <Formik
        initialValues={{
          worktitle: data?.worktitle || "",
          workDescribe: data?.workDescribe || "",
          assistanceId: data?.assistanceId || assistanceId,
          workDate: data?.workDate
            ? data.workDate.slice(0, 16)
            : "",
          id: data?.id || ""
        }}

        enableReinitialize
       onSubmit={(values) => onSubmit(values)}
      >
        {({ values, handleChange, handleBlur }) => (
          <Form>
            <ModalBody>

              {/* عنوان */}
              <FormGroup>
                <Label>عنوان وظیفه</Label>
                <Input
                  name="worktitle"
                  value={values.worktitle}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </FormGroup>

              {/* توضیحات */}
              <FormGroup>
                <Label>توضیحات</Label>
                <Input
                  type="textarea"
                  rows={4}
                  name="workDescribe"
                  value={values.workDescribe}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </FormGroup>

              {/* شناسه دستیار */}
              <FormGroup>
                <Label>دستیار</Label>

                <Input
                  type="select"
                  name="assistanceId"
                  value={values.assistanceId}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  <option value="">انتخاب دستیار</option>

                  {assistances?.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.assistanceName} - {item.courseName}
                    </option>
                  ))}
                </Input>
              </FormGroup>

              {/* تاریخ */}
              <FormGroup>
                <Label>تاریخ انجام</Label>
                <Input
                  type="datetime-local"
                  name="workDate"
                  value={values.workDate}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </FormGroup>

              <FormGroup>
                <Label>شناسه</Label>
                <Input value={values.id} disabled />
              </FormGroup>

              <div className="d-flex justify-content-end gap-1">
                <Button color="secondary" type="button" onClick={toggle}>
                  بستن
                </Button>

                <Button color="primary" type="submit">
                  {mode === "add"
                    ? "ثبت وظیفه"
                    : "ذخیره تغییرات"}
                </Button>
              </div>

            </ModalBody>
          </Form>
        )}
      </Formik>
    </Modal>
  );
}