import React, { Fragment, useMemo, useState } from "react";
import {
    Col,
    Row,
    UncontrolledButtonDropdown,
    Card,
    CardHeader,
    CardTitle,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Input,
    Label,
    Button,
    DropdownMenu,
    DropdownItem,
    DropdownToggle,
    Badge,
    Spinner,
} from "reactstrap";
import {
    ChevronDown,
    Share,
    Printer,
    FileText,
    Grid,
    File,
    Copy,
    Plus,
    Edit,
    Briefcase,
    MapPin,
    ExternalLink,
} from "react-feather";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import toast from "react-hot-toast";
import StatsHorizontal from "../Global/StatsHorizontal";
import ComponentSpinner from "../../@core/components/spinner/Loading-spinner";
import { useBuilding } from "../../utility/hooks/useBuilding";
import { useCreateDepartment } from "../../utility/hooks/useCreateDepartment";
import { useUpdateDepartment } from "../../utility/hooks/useUpdateDepartment";

const NESHAN_STATIC_API_KEY = "service.78ed209945744b538f84207424319666";

const isValidCoordinate = (lat, lng) => {
    const latNum = parseFloat(lat);
    const lngNum = parseFloat(lng);
    return (
        lat !== "" &&
        lng !== "" &&
        lat !== undefined &&
        lng !== undefined &&
        !Number.isNaN(latNum) &&
        !Number.isNaN(lngNum) &&
        latNum >= -90 &&
        latNum <= 90 &&
        lngNum >= -180 &&
        lngNum <= 180
    );
};

const DepartmentFormFields = ({ buildings }) => {
    return (
        <Row className="g-2">
            <Col md="12" className="mt-1">
                <Label for="depName">نام دپارتمان</Label>
                <Field
                    id="depName"
                    name="depName"
                    as={Input}
                    type="text"
                    placeholder="نام دپارتمان را وارد کنید"
                />
                <ErrorMessage
                    name="depName"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>

            <Col md="6" className="mt-1">
                <Label for="buildingId">ساختمان</Label>
                <Field id="buildingId" name="buildingId" as="select" className="form-select">
                    <option value="">انتخاب ساختمان...</option>
                    {buildings.map((b) => (
                        <option key={b.id} value={b.id}>
                            {b.buildingName}
                        </option>
                    ))}
                </Field>
                <ErrorMessage
                    name="buildingId"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>

           
        </Row>
    );
};

const validationSchema = Yup.object({
    depName: Yup.string().required("نام دپارتمان الزامی است"),
    buildingId: Yup.string().required("انتخاب ساختمان الزامی است"),
  
});

const AddDepartmentModal = ({ open, handleModal, handleAddDepartment, buildings ,isLoading}) => {

      if (isLoading) {
    return <Spinner />
  }

    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>افزودن دپارتمان جدید</ModalHeader>
            <Formik
                initialValues={{
                    depName: "",
                    buildingId: "",
                  
                }}
                validationSchema={validationSchema}
                onSubmit={handleAddDepartment}
            >
                {({ resetForm }) => (
                    <Form>
                        <ModalBody>
                            <DepartmentFormFields buildings={buildings} />
                        </ModalBody>

                        <ModalFooter>
                            <Button
                                color="secondary"
                                type="button"
                                onClick={() => {
                                    resetForm();
                                    handleModal();
                                }}
                            >
                                انصراف
                            </Button>

                            <Button color="primary" type="submit">
                                ثبت دپارتمان
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};

const UpdateDepartmentModal = ({
    open,
    handleModal,
    handleUpdateDepartment,
    selectedDepartment,
    buildings,
}) => {
    if (!selectedDepartment) return null;

    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>ویرایش دپارتمان</ModalHeader>
            <Formik
                enableReinitialize
                initialValues={{
                    id: selectedDepartment.id,
                    name: selectedDepartment.name || "",
                    buildingId: selectedDepartment.buildingId || "",
                    managerId: selectedDepartment.managerId ?? "",
                }}
                validationSchema={validationSchema}
                onSubmit={handleUpdateDepartment}
            >
                {({ resetForm }) => (
                    <Form>
                        <ModalBody>
                            <DepartmentFormFields buildings={buildings} />
                        </ModalBody>

                        <ModalFooter>
                            <Button
                                color="secondary"
                                type="button"
                                onClick={() => {
                                    resetForm();
                                    handleModal();
                                }}
                            >
                                انصراف
                            </Button>

                            <Button color="primary" type="submit">
                                ذخیره تغییرات
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};

const LocationModal = ({ open, handleModal, selectedLocation }) => {
    if (!selectedLocation) return null;

    const { buildingName, latitude, longitude } = selectedLocation;
    const valid = isValidCoordinate(latitude, longitude);

    const staticMapUrl = valid
        ? `https://api.neshan.org/v5/static?key=${NESHAN_STATIC_API_KEY}&type=standard-day&latitude=${latitude}&longitude=${longitude}&zoom=15&width=700&height=400&marker=red`
        : null;

    const neshanFullMapUrl = valid
        ? `https://neshan.org/maps/@${latitude},${longitude},15z`
        : null;

    return (
        <Modal isOpen={open} toggle={handleModal} className="modal-lg" backdrop="static">
            <ModalHeader toggle={handleModal}>
                موقعیت مکانی «{buildingName}»
            </ModalHeader>
            <ModalBody>
                {valid ? (
                    <div className="d-flex flex-column align-items-center">
                        <img
                            src={staticMapUrl}
                            alt={`نقشه ${buildingName}`}
                            className="w-100 rounded border mb-1"
                            style={{ maxHeight: "420px", objectFit: "cover" }}
                        />
                        <div className="text-muted small mb-1">
                            عرض جغرافیایی: {latitude} — طول جغرافیایی: {longitude}
                        </div>
                    </div>
                ) : (
                    <div className="text-center text-muted py-3">
                        مختصات معتبری برای ساختمان این دپارتمان ثبت نشده است.
                    </div>
                )}
            </ModalBody>
            <ModalFooter>
                <Button color="secondary" onClick={handleModal}>
                    بستن
                </Button>
                {valid && (
                    <Button
                        tag="a"
                        href={neshanFullMapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        color="primary"
                    >
                        <ExternalLink size={15} />
                        <span className="align-middle ms-50">مشاهده در نشان</span>
                    </Button>
                )}
            </ModalFooter>
        </Modal>
    );
};

export const DepartmentList = ({ data}) => {
    const [currentPage, setCurrentPage] = useState(0);
    const [searchValue, setSearchValue] = useState("");
    const [filteredData, setFilteredData] = useState([]);

    const [addModal, setAddModal] = useState(false);
    const [updateModal, setUpdateModal] = useState(false);
    const [locationModal, setLocationModal] = useState(false);
    const [selectedDepartment, setSelectedDepartment] = useState(null);
    const [selectedLocation, setSelectedLocation] = useState(null);

    const { mutate: addDepartment } = useCreateDepartment();
    const { mutate: updateDepartment } = useUpdateDepartment();
  const { data:buildings, isLoading, isError } = useBuilding()




    const handleAddModal = () => {
        setAddModal(!addModal);
    };

    const handleUpdateModal = (row = null) => {
        setSelectedDepartment(row);
        setUpdateModal(!updateModal);
    };

    const handleLocationModal = (row = null) => {
        setSelectedLocation(row?.building || null);
        setLocationModal(!locationModal);
    };

    const handleAddDepartment = (values, { resetForm }) => {
        addDepartment(values, {
            onSuccess: () => {
                resetForm();
                handleAddModal();
                toast.success("دپارتمان با موفقیت اضافه شد");
            },
        });

        resetForm();
        handleAddModal();
    };

    const handleUpdateDepartment = (values, { resetForm }) => {
        const data = {
            id: selectedDepartment.id,
            ...values,
        };
        updateDepartment(data, {
            onSuccess: () => {
                resetForm();
                handleUpdateModal();
                toast.success("دپارتمان با موفقیت ویرایش شد");
            },
        });

        resetForm();
        handleUpdateModal();
    };
    const tableData =
        data?.slice().reverse().map((item) => ({
            id: item.id,
            name: item.name || item.depName,
            buildingId: item.buildingId,
            managerId: item.managerId,
            building: item.building,
            buildingName: item.buildingName || item.building?.buildingName,
        })) || [];

    const finalData = searchValue ? filteredData : tableData;

    const totalDepartments = tableData.length;

    const columns = [
        {
            name: "نام دپارتمان",
            selector: (row) => row.name,
            sortable: true,
            minWidth: "260px",
        },
        {
            name: "ساختمان",
            selector: (row) => row.buildingName,
            sortable: true,
            minWidth: "200px",
            cell: (row) =>
                row.buildingName ? (
                    <span>{row.buildingName}</span>
                ) : (
                    <span className="text-muted fst-italic">-</span>
                ),
        },
        {
            name: "وضعیت ساختمان",
            selector: (row) => row.building?.active,
            sortable: true,
            width: "140px",
            cell: (row) =>
                row.building ? (
                    <Badge color={row.building.active ? "light-success" : "light-secondary"} pill>
                        {row.building.active ? "فعال" : "غیرفعال"}
                    </Badge>
                ) : (
                    <span className="text-muted fst-italic">-</span>
                ),
        },
        {
            name: "مدیر",
            selector: (row) => row.managerId,
            sortable: true,
            width: "100px",
            cell: (row) =>
                row.managerId ? (
                    <span>{row.managerId}</span>
                ) : (
                    <span className="text-muted fst-italic">-</span>
                ),
        },
        {
            name: "عملیات",
            allowOverflow: true,
            minWidth: "150px",
            cell: (row) => (
                <div className="d-flex">
                    <Button.Ripple
                        color="flat-primary"
                        className="btn-icon"
                        title="ویرایش"
                        onClick={() => handleUpdateModal(row)}
                    >
                        <Edit size={15} />
                    </Button.Ripple>

                    <Button.Ripple
                        color="flat-primary"
                        className="btn-icon"
                        title="نمایش لوکیشن ساختمان"
                        disabled={
                            !row.building ||
                            !isValidCoordinate(row.building.latitude, row.building.longitude)
                        }
                        onClick={() => handleLocationModal(row)}
                    >
                        <MapPin size={15} />
                    </Button.Ripple>
                </div>
            ),
        },
    ];

    const handleFilter = (e) => {
        const value = e.target.value.toLowerCase();
        setSearchValue(value);

        if (!value) {
            setFilteredData([]);
            return;
        }

        const updatedData = tableData.filter((item) => {
            const name = item.name?.toLowerCase() || "";
            const buildingName = item.buildingName?.toLowerCase() || "";
            const id = String(item.id || "").toLowerCase();
            return (
                name.includes(value) ||
                buildingName.includes(value) ||
                id.includes(value)
            );
        });

        setFilteredData(updatedData);
    };

    const handlePagination = (page) => {
        setCurrentPage(page.selected);
    };

    const CustomPagination = () => (
        <ReactPaginate
            previousLabel=""
            nextLabel=""
            forcePage={currentPage}
            onPageChange={(page) => handlePagination(page)}
            pageCount={
                searchValue.length
                    ? Math.ceil(filteredData.length / 7)
                    : Math.ceil(tableData.length / 7) || 1
            }
            breakLabel="..."
            pageRangeDisplayed={2}
            marginPagesDisplayed={2}
            activeClassName="active"
            pageClassName="page-item"
            breakClassName="page-item"
            nextLinkClassName="page-link"
            pageLinkClassName="page-link"
            breakLinkClassName="page-link"
            previousLinkClassName="page-link"
            nextClassName="page-item next-item"
            previousClassName="page-item prev-item"
            containerClassName="pagination react-paginate separated-pagination pagination-sm justify-content-end pe-1 mt-1"
        />
    );

    function convertArrayOfObjectsToCSV(array) {
        let result;
        const columnDelimiter = ",";
        const lineDelimiter = "\n";
        const keys = ["id", "name", "buildingId", "buildingName", "managerId"];
        result = "";
        result += keys.join(columnDelimiter);
        result += lineDelimiter;

        array.forEach((item) => {
            let ctr = 0;
            keys.forEach((key) => {
                if (ctr > 0) result += columnDelimiter;
                result += item[key] ?? "";
                ctr++;
            });
            result += lineDelimiter;
        });

        return result;
    }

    function downloadCSV(array) {
        const link = document.createElement("a");
        let csv = convertArrayOfObjectsToCSV(array);
        if (csv === null) return;

        const filename = "department-list.csv";

        if (!csv.match(/^data:text\/csv/i)) {
            csv = `data:text/csv;charset=utf-8,${csv}`;
        }

        link.setAttribute("href", encodeURI(csv));
        link.setAttribute("download", filename);
        link.click();
    }

    return (
        <Fragment>
            <div className="app-user-list">
                <Row>
                    <Col lg="12" sm="12">
                        <StatsHorizontal
                            color="primary"
                            statTitle="تعداد کل دپارتمان‌ها"
                            icon={<Briefcase size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{totalDepartments}</h3>}
                        />
                    </Col>
                </Row>
            </div>

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست دپارتمان‌ها</CardTitle>
                    <div className="d-flex mt-md-0 mt-1">
                        <Button
                            color="primary"
                            className="me-1"
                            onClick={() => handleAddModal()}
                        >
                            <Plus size={15} />
                            <span className="align-middle ms-50">افزودن دپارتمان</span>
                        </Button>

                        <UncontrolledButtonDropdown>
                            <DropdownToggle color="secondary" caret outline>
                                <Share size={15} />
                                <span className="align-middle ms-50">Export</span>
                            </DropdownToggle>
                            <DropdownMenu>
                                <DropdownItem className="w-100">
                                    <Printer size={15} />
                                    <span className="align-middle ms-50">Print</span>
                                </DropdownItem>
                                <DropdownItem className="w-100" onClick={() => downloadCSV(tableData)}>
                                    <FileText size={15} />
                                    <span className="align-middle ms-50">CSV</span>
                                </DropdownItem>
                                <DropdownItem className="w-100">
                                    <Grid size={15} />
                                    <span className="align-middle ms-50">Excel</span>
                                </DropdownItem>
                                <DropdownItem className="w-100">
                                    <File size={15} />
                                    <span className="align-middle ms-50">PDF</span>
                                </DropdownItem>
                                <DropdownItem className="w-100">
                                    <Copy size={15} />
                                    <span className="align-middle ms-50">Copy</span>
                                </DropdownItem>
                            </DropdownMenu>
                        </UncontrolledButtonDropdown>
                    </div>
                </CardHeader>

                <Row className="justify-content-end mx-0">
                    <Col className="d-flex align-items-center justify-content-end mt-1" md="6" sm="12">
                        <Label className="me-1" for="search-input">
                            جستجو
                        </Label>
                        <Input
                            className="dataTable-filter mb-50"
                            type="text"
                            bsSize="sm"
                            id="search-input"
                            value={searchValue}
                            onChange={handleFilter}
                        />
                    </Col>
                </Row>

                <div className="react-dataTable">
                    <DataTable
                        noHeader
                        pagination
                        columns={columns}
                        paginationPerPage={7}
                        className="react-dataTable"
                        sortIcon={<ChevronDown size={10} />}
                        paginationComponent={CustomPagination}
                        paginationDefaultPage={currentPage + 1}
                        data={finalData}
                    />
                </div>
            </Card>

            <AddDepartmentModal
                open={addModal}
                handleModal={handleAddModal}
                handleAddDepartment={handleAddDepartment}
                buildings={buildings}
                isLoading={isLoading}
            />

            <UpdateDepartmentModal
                open={updateModal}
                handleModal={handleUpdateModal}
                handleUpdateDepartment={handleUpdateDepartment}
                selectedDepartment={selectedDepartment}
                buildings={buildings}
            />

            <LocationModal
                open={locationModal}
                handleModal={handleLocationModal}
                selectedLocation={selectedLocation}
            />
        </Fragment>
    );
};

export default DepartmentList;