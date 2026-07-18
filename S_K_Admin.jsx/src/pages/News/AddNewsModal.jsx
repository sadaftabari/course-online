import React, { useState } from "react";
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

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useCreateNews } from "../../utility/hooks/useCreateNews";
import KeywordTagInput from "./KeywordTagInput";
import useNewsCategories from "../../utility/hooks/useNewsCategoriesList";
import { useUpdateNews } from "../../utility/hooks/useUpdateNews";
import { generateNewsContent } from "../../services/generateNewsContent";

const AddNewsModal = ({ open, toggle, Detail = null }) => {
    const news = Detail?.detailsNewsDto
    const createMutation = useCreateNews();
    const updateMutation = useUpdateNews();
    const isPending =
        createMutation.isPending || updateMutation.isPending;
    const { data: categorieList } = useNewsCategories();
    console.log("categories", categorieList);

    const validationSchema = Yup.object({
        Title: Yup.string().required("عنوان الزامی است"),
        MiniDescribe: Yup.string().required("توضیح کوتاه الزامی است"),
        Describe: Yup.string().required("توضیحات الزامی است"),
        NewsCatregoryId: Yup.string().required("دسته‌بندی الزامی است"),
    });
    const [isGenerating, setIsGenerating] = useState(false);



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
            console.log(333333);

            formData.append("Id", news.id);

            updateMutation.mutate(formData, {
                onSuccess: () => {
                    toggle();
                },
            });

        } else {
            console.log(8888888);
            createMutation.mutate(formData, {
                onSuccess: () => {
                    toggle();
                },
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
                {({ setFieldValue, values }) => {

                    const [aiLoading, setAiLoading] = useState(false);
                    const [aiLoadingMini, setAiLoadingMini] = useState(false);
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
                            toast.error("اول عنوان دوره را وارد کنید");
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
                    return (
                        <Form>
                            <ModalBody>
                                <Row className="g-2">


                                    {/* Image */}
                                    <Col md="6">
                                        <Label>عکس خبر</Label>
                                        <Input
                                            type="file"
                                            onChange={(e) =>
                                                setFieldValue("Image", e.target.files[0])
                                            }
                                        />
                                    </Col>

                                    {/* Title */}
                                    <Col md="6">
                                        <Label>عنوان</Label>
                                        <Field name="Title" as={Input} />
                                        <ErrorMessage
                                            name="Title"
                                            component="div"
                                            className="text-danger small mt-1"
                                        />
                                    </Col>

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
                                         <ErrorMessage
                                            name="MiniDescribe"
                                            component="div"
                                            className="text-danger small mt-1"
                                        />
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
                                        <Field name="Describe" as={Input} type="textarea" rows={4} />
                                        <ErrorMessage
                                            name="Describe"
                                            component="div"
                                            className="text-danger small mt-1"
                                        />
                                    </Col>
                                 

                                    {/* Keyword */}
                                    <Col md="6">
                                        <Label>کلمات کلیدی</Label>
                                        <KeywordTagInput
                                            value={values.Keyword}
                                            setFieldValue={setFieldValue}
                                        />
                                    </Col>

                                    {/* Google Title */}
                                    <Col md="6">
                                        <Label>Google Title</Label>
                                        <Field name="GoogleTitle" as={Input} />
                                    </Col>

                                    {/* Google Describe */}
                                    <Col md="12">
                                        <Label>Google Describe</Label>
                                        <Field name="GoogleDescribe" as={Input} />
                                    </Col>

                                    {/* Category */}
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
                                        <ErrorMessage
                                            name="NewsCatregoryId"
                                            component="div"
                                            className="text-danger small mt-1"
                                        />
                                    </Col>

                                    {/* Slider */}
                                    <Col md="6" className="d-flex align-items-center">
                                        <Label className="me-2">نمایش در اسلایدر</Label>
                                        <Input
                                            type="checkbox"
                                            checked={values.IsSlider}
                                            onChange={(e) =>
                                                setFieldValue("IsSlider", e.target.checked)
                                            }
                                        />
                                    </Col>
                                </Row>
                            </ModalBody>

                            <ModalFooter>
                                <Button color="secondary" onClick={toggle}>
                                    انصراف
                                </Button>
                                <Button type="submit" color="primary" disabled={isPending}>
                                    {isPending
                                        ? "در حال ذخیره..."
                                        : news
                                            ? "ذخیره تغییرات"
                                            : "ثبت خبر"}
                                </Button>
                            </ModalFooter>
                        </Form>
                    );
                }}
            </Formik>
        </Modal>
    );
};

export default AddNewsModal;