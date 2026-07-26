import React, { useState, useEffect, useRef, useMemo, Fragment } from "react";
import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
    Row,
    Col,
    Input,
    Label,
    
} from "reactstrap";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Check } from 'react-feather'
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";

// ** bs-stepper
import Stepper from 'bs-stepper'
import 'bs-stepper/dist/css/bs-stepper.min.css'

import { useCreateNews } from "../../utility/hooks/useCreateNews";
import KeywordTagInput from "./KeywordTagInput";
import useNewsCategories from "../../utility/hooks/useNewsCategoriesList";
import { useUpdateNews } from "../../utility/hooks/useUpdateNews";
import { generateNewsContent } from "../../services/generateNewsContent";

const stepFieldsMap = {
    0: ['Title', 'NewsCatregoryId'],
    1: ['MiniDescribe', 'Describe'],
    2: []
}

const steps = [
    { title: 'اطلاعات اصلی', subtitle: 'عنوان، دسته‌بندی و تصویر' },
    { title: 'محتوا', subtitle: 'توضیح کوتاه، توضیحات و کلمات کلیدی' },
    { title: 'سئو', subtitle: 'Google Title و Describe' }
]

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
    "image",
];

const AddNewsModalForm = ({ categorieList, setFieldValue, values, isPending, news, toggle, validateForm, touched, setTouched }) => {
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
            toast.error("اول عنوان خبر را وارد کنید");
            return;
        }
        try {
            setAiLoading(true);
            const text = await generateNewsContent(values.Title, "full");
            setFieldValue("Describe", text);
        } catch (err) {
            toast.error("خطا در تولید توضیحات");
        } finally {
            setAiLoading(false);
        }
    };

    const handleGenerateMiniDescribe = async () => {
        if (!values.Title) {
            toast.error("اول عنوان خبر را وارد کنید");
            return;
        }
        try {
            setAiLoadingMini(true);
            const text = await generateNewsContent(values.Title, "mini");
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

    const isLastStep = activeStep === steps.length - 1;

    return (
        <Form>
            <ModalBody>
                <div className='bs-stepper wizard-modern' ref={stepperRef}>
                    {/* Header مراحل */}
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
                        {/* مرحله ۱: اطلاعات اصلی */}
                        <div className={`content ${activeStep === 0 ? 'active dstepper-block' : ''}`}>
                            <Row className="g-2">
                                <Col md="6">
                                    <Label>عکس خبر</Label>
                                    <Input
                                        type="file"
                                        onChange={(e) => setFieldValue("Image", e.target.files[0])}
                                    />
                                </Col>

                                <Col md="6">
                                    <Label>عنوان</Label>
                                    <Field name="Title" as={Input} />
                                    <ErrorMessage name="Title" component="div" className="text-danger small mt-1" />
                                </Col>

                                <Col md="6">
                                    <Label>دسته‌بندی</Label>
                                    <Field name="NewsCatregoryId" as={Input} type="select">
                                        <option value="">انتخاب دسته‌بندی</option>
                                        {categorieList?.map((item) => (
                                            <option key={item.id} value={item.id}>
                                                {item.categoryName}
                                            </option>
                                        ))}
                                    </Field>
                                    <ErrorMessage name="NewsCatregoryId" component="div" className="text-danger small mt-1" />
                                </Col>

                                <Col md="6" className="d-flex align-items-center">
                                    <Label className="me-2 mb-0">نمایش در اسلایدر</Label>
                                    <Input
                                        type="checkbox"
                                        checked={values.IsSlider}
                                        onChange={(e) => setFieldValue("IsSlider", e.target.checked)}
                                    />
                                </Col>
                            </Row>
                        </div>

                        {/* مرحله ۲: محتوا */}
                        <div className={`content ${activeStep === 1 ? 'active dstepper-block' : ''}`}>
                            <Row className="g-2">
                                <Col md="12">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <Label className="mb-0">توضیح کوتاه</Label>
                                        <Button
                                            type="button"
                                            size="sm"
                                            color="info"
                                            outline
                                            disabled={aiLoadingMini}
                                            onClick={handleGenerateMiniDescribe}
                                        >
                                            {aiLoadingMini ? "در حال تولید..." : "✨ تولید با AI"}
                                        </Button>
                                    </div>
                                    <Field name="MiniDescribe" as={Input} />
                                    <ErrorMessage name="MiniDescribe" component="div" className="text-danger small mt-1" />
                                </Col>

                                <Col md="12">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <Label className="mb-0">توضیحات</Label>
                                        <Button
                                            type="button"
                                            size="sm"
                                            color="info"
                                            outline
                                            disabled={aiLoading}
                                            onClick={handleGenerateDescribe}
                                        >
                                            {aiLoading ? "در حال تولید..." : "✨ تولید با AI"}
                                        </Button>
                                    </div>
                                    <ReactQuill
                                        theme="snow"
                                        value={values.Describe}
                                        onChange={(value) => setFieldValue("Describe", value)}
                                        modules={quillModules}
                                        formats={quillFormats}
                                        placeholder="توضیحات خبر را وارد کنید..."
                                    />

                                    <ErrorMessage
                                        name="Describe"
                                        component="div"
                                        className="text-danger small mt-1"
                                    />
                                </Col>

                                <Col md="12">
                                    <Label>کلمات کلیدی</Label>
                                    <KeywordTagInput
                                        value={values.Keyword}
                                        setFieldValue={setFieldValue}
                                    />
                                </Col>
                            </Row>
                        </div>

                        {/* مرحله ۳: سئو */}
                        <div className={`content ${activeStep === 2 ? 'active dstepper-block' : ''}`}>
                            <Row className="g-2">
                                <Col md="6">
                                    <Label>Google Title</Label>
                                    <Field name="GoogleTitle" as={Input} />
                                </Col>

                                <Col md="12">
                                    <Label>Google Describe</Label>
                                    <Field name="GoogleDescribe" as={Input} />
                                </Col>
                            </Row>
                        </div>
                    </div>
                </div>
            </ModalBody>

            <ModalFooter>
                <Button color="secondary" onClick={toggle} type="button">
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
                    <Button type="submit" color="primary" disabled={isPending}>
                        {isPending
                            ? "در حال ذخیره..."
                            : news
                                ? "ذخیره تغییرات"
                                : "ثبت خبر"}
                    </Button>
                )}
            </ModalFooter>
        </Form>
    );
};

const AddNewsModal = ({ open, toggle, Detail = null }) => {
    const news = Detail?.detailsNewsDto
    const createMutation = useCreateNews();
    const updateMutation = useUpdateNews();
    const isPending = createMutation.isPending || updateMutation.isPending;
    const { data: categorieList } = useNewsCategories();

    const validationSchema = Yup.object({
        Title: Yup.string().required("عنوان الزامی است"),
        MiniDescribe: Yup.string().required("توضیح کوتاه الزامی است"),
        Describe: Yup.string().required("توضیحات الزامی است"),
        NewsCatregoryId: Yup.string().required("دسته‌بندی الزامی است"),
    });

    const handleSubmit = (values) => {
        const formData = new FormData();

        formData.append("Title", values.Title);
        formData.append("GoogleTitle", values.GoogleTitle || "");
        formData.append("GoogleDescribe", values.GoogleDescribe || "");
        formData.append("MiniDescribe", values.MiniDescribe);
        formData.append("Describe", values.Describe);
        formData.append("Keyword", values.Keyword?.join(",") || "");
        formData.append("IsSlider", values.IsSlider);
        formData.append("NewsCatregoryId", values.NewsCatregoryId);

        if (values.Image) {
            formData.append("Image", values.Image);
        }

        if (news) {
            formData.append("Id", news.id);
            updateMutation.mutate(formData, {
                onSuccess: () => toggle(),
            });
        } else {
            createMutation.mutate(formData, {
                onSuccess: () => toggle(),
            });
        }
    };

    return (
        <Modal isOpen={open} toggle={toggle} size="lg" backdrop="static">
            <ModalHeader toggle={toggle}>
                {news ? "ویرایش خبر" : "ایجاد خبر جدید"}
            </ModalHeader>
            <Formik
                initialValues={{
                    Title: news?.title ?? "",
                    GoogleTitle: news?.googleTitle ?? "",
                    GoogleDescribe: news?.googleDescribe ?? "",
                    MiniDescribe: news?.miniDescribe ?? "",
                    Describe: news?.describe ?? "",
                    Keyword: news?.keyword ? news.keyword.split(",") : [],
                    IsSlider: news?.isSlider ?? false,
                    NewsCatregoryId: news?.newsCatregoryId ?? "",
                    Image: null,
                }}
                enableReinitialize
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                {({ setFieldValue, values, validateForm, touched, setTouched }) => (
                    <AddNewsModalForm
                        categorieList={categorieList}
                        setFieldValue={setFieldValue}
                        values={values}
                        isPending={isPending}
                        news={news}
                        toggle={toggle}
                        validateForm={validateForm}
                        touched={touched}
                        setTouched={setTouched}
                    />
                )}
            </Formik>
        </Modal>
    );
};

export default AddNewsModal;