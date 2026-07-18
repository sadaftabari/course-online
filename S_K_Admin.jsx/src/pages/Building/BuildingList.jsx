import React, { Fragment, useState, useRef } from "react";
import { useFormikContext } from "formik";
import NeshanMap from "react-neshan-map-leaflet";
import "leaflet/dist/leaflet.css";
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
    // CustomInput,
    Badge,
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
    Home,
    MapPin,
    ExternalLink,
} from "react-feather";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
// import { useCreateBuilding } from "../../../utility/hooks/useCreateBuilding";
// import { useUpdateBuilding } from "../../../utility/hooks/useUpdateBuilding";
import toast from "react-hot-toast";
import StatsHorizontal from "../Global/StatsHorizontal";
import { useCreateBuilding } from "../../utility/hooks/useCreateBuilding";
import { BuildingDetailsModal } from "./BuildingDetailsModal";
import { useUpdateBuilding } from "../../utility/hooks/useUpdateBuilding";


const NESHAN_WEB_API_KEY = "web.b2840483322c49e48daf58c6bc543308";


const NESHAN_STATIC_API_KEY = "service.78ed209945744b538f84207424319666";


const NESHAN_SEARCH_API_KEY = "service.617d7a2445ef44889f2ebdff9c2ac315";

const isValidCoordinate = (lat, lng) => {
    const latNum = parseFloat(lat);
    const lngNum = parseFloat(lng);
    return (
        lat !== "" &&
        lng !== "" &&
        !Number.isNaN(latNum) &&
        !Number.isNaN(lngNum) &&
        latNum >= -90 &&
        latNum <= 90 &&
        lngNum >= -180 &&
        lngNum <= 180
    );
};
const MapPicker = () => {
    const { setFieldValue, values } = useFormikContext();
    const markerRef = useRef(null);
    const mapRef = useRef(null);
    const leafletRef = useRef(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [searching, setSearching] = useState(false);

    const initialLat = values.latitude ? Number(values.latitude) : 35.6997;
    const initialLng = values.longitude ? Number(values.longitude) : 51.3380;


    const handleMapInit = (L, map) => {
        leafletRef.current = L;
        mapRef.current = map;

        map.invalidateSize();

        if (values.latitude && values.longitude) {
            markerRef.current = L.marker([initialLat, initialLng]).addTo(map);
        }

        map.on("click", (event) => {
            const selectedLat = event.latlng.lat;
            const selectedLng = event.latlng.lng;

            setFieldValue("latitude", selectedLat.toFixed(6));
            setFieldValue("longitude", selectedLng.toFixed(6));

            if (markerRef.current) {
                markerRef.current.remove();
            }

            markerRef.current = L.marker([selectedLat, selectedLng]).addTo(map);
        });
    };

    const handleSearch = async () => {
        const term = searchTerm.trim();
        if (!term || !mapRef.current || !leafletRef.current) return;

        setSearching(true);
        try {
            const response = await fetch(
                `https://api.neshan.org/v4/geocoding?address=${encodeURIComponent(
                    term
                )}`,
                {
                    headers: { "Api-Key": NESHAN_SEARCH_API_KEY },
                }
            );

            const result = await response.json();

            if (result?.status !== "OK" || !result?.location) {
                toast.error("نتیجه‌ای برای این جستجو پیدا نشد");
                return;
            }

            // در پاسخ Geocoding API نشان: location.y = latitude و location.x = longitude
            const foundLat = result.location.y;
            const foundLng = result.location.x;

            mapRef.current.setView([foundLat, foundLng], 16);

            if (markerRef.current) {
                markerRef.current.remove();
            }
            markerRef.current = leafletRef.current
                .marker([foundLat, foundLng])
                .addTo(mapRef.current);

            setFieldValue("latitude", foundLat.toFixed(6));
            setFieldValue("longitude", foundLng.toFixed(6));
        } catch (error) {
            toast.error("خطا در برقراری ارتباط با سرویس جستجو");
        } finally {
            setSearching(false);
        }
    };

    const handleSearchKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleSearch();
        }
    };

    return (
        <div>

            <style>{`
                .leaflet-container,
                .leaflet-pane,
                .leaflet-map-pane,
                .leaflet-control-container {
                    direction: ltr !important;
                }
            `}</style>

            <div className="d-flex mb-1">
                <Input
                    type="text"
                    placeholder="جستجوی خیابان، مکان یا کسب‌وکار..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={handleSearchKeyDown}
                    className="me-1"
                    dir="rtl"
                />
                <Button
                    color="primary"
                    type="button"
                    disabled={searching}
                    onClick={handleSearch}
                >
                    {searching ? "..." : "جستجو"}
                </Button>
            </div>

            <div
                dir="ltr"
                style={{
                    width: "100%",
                    height: "400px",
                    borderRadius: "10px",
                    overflow: "hidden",
                }}
            >
                <NeshanMap
                    options={{
                        key: NESHAN_WEB_API_KEY,
                        maptype: "standard-day",
                        poi: true,
                        traffic: false,
                        center: [initialLat, initialLng],
                        zoom: 14,
                    }}
                    onInit={handleMapInit}
                    style={{ width: "100%", height: "100%" }}
                />
            </div>
        </div>
    );
};
const BuildingFormFields = ({ mapKey,values, setFieldValue ,   isEdit = false, }) => {
    return (
        <Row className="g-2">
            <Col md="12" className="mt-1">
                <Label for="buildingName">نام ساختمان</Label>
                <Field
                    id="buildingName"
                    name="buildingName"
                    as={Input}
                    type="text"
                    placeholder="نام ساختمان را وارد کنید"
                />
                <ErrorMessage
                    name="buildingName"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>

            <Col md="4" className="mt-1">
                <Label for="floor">تعداد طبقات</Label>
                <Field
                    id="floor"
                    name="floor"
                    as={Input}
                    type="number"
                    placeholder="تعداد طبقات"
                />
                <ErrorMessage
                    name="floor"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>

            <Col md="4" className="mt-1">
                <Label for="latitude">عرض جغرافیایی (Latitude)</Label>
                <Field
                    id="latitude"
                    name="latitude"
                    as={Input}
                    type="text"
                    placeholder="مثال: 35.6997"
                />
                <ErrorMessage
                    name="latitude"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>

            <Col md="4" className="mt-1">
                <Label for="longitude">طول جغرافیایی (Longitude)</Label>
                <Field
                    id="longitude"
                    name="longitude"
                    as={Input}
                    type="text"
                    placeholder="مثال: 51.3380"
                />
                <ErrorMessage
                    name="longitude"
                    component="div"
                    className="text-danger mt-1"
                />
            </Col>

            <Col md="12" className="mt-2">
                <Label>انتخاب موقعیت روی نقشه</Label>


                <MapPicker key={mapKey} />
            </Col>
           {isEdit && (
                <Col md="12" className="mt-1">
                    <div className="form-check form-switch">
                        <Input
                            type="switch"
                            id="active"
                            checked={values.active}
                            onChange={(e) =>
                                setFieldValue("active", e.target.checked)
                            }
                        />

                        <Label
                            className="form-check-label"
                            for="active"
                        >
                            {values.active ? "فعال" : "غیرفعال"}
                        </Label>
                    </div>
                </Col>
            )}

        </Row>
    );
};

const validationSchema = Yup.object({
    buildingName: Yup.string().required("نام ساختمان الزامی است"),
    floor: Yup.number()
        .typeError("تعداد طبقات باید عدد باشد")
        .min(0, "تعداد طبقات نمی‌تواند منفی باشد")
        .required("تعداد طبقات الزامی است"),
    latitude: Yup.string().required("عرض جغرافیایی الزامی است"),
    longitude: Yup.string().required("طول جغرافیایی الزامی است"),
});

const AddBuildingModal = ({ open, handleModal, handleAddBuilding }) => {

    const [mapKey, setMapKey] = useState(0);

    return (
        <Modal
            isOpen={open}
            toggle={handleModal}
            className="modal-lg"
            backdrop="static"
            onOpened={() => setMapKey((k) => k + 1)}
        >
            <ModalHeader toggle={handleModal}>افزودن ساختمان جدید</ModalHeader>
            <Formik
                initialValues={{
                    buildingName: "",
                    floor: "",
                    latitude: "",
                    longitude: "",


                }}
                validationSchema={validationSchema}
                onSubmit={handleAddBuilding}
            >
                {({ resetForm }) => (
                    <Form>
                        <ModalBody>
                            <BuildingFormFields mapKey={mapKey} isEdit={false} />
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
                                ثبت ساختمان
                            </Button>
                        </ModalFooter>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};

const UpdateBuildingModal = ({ open, handleModal, handleUpdateBuilding, selectedBuilding }) => {
    const [mapKey, setMapKey] = useState(0);

    if (!selectedBuilding) return null;

    return (
        <Modal
            isOpen={open}
            toggle={handleModal}
            className="modal-lg"
            backdrop="static"
            onOpened={() => setMapKey((k) => k + 1)}
        >
            <ModalHeader toggle={handleModal}>ویرایش ساختمان</ModalHeader>
            <Formik
                enableReinitialize
                initialValues={{
                    id: selectedBuilding.id,
                    buildingName: selectedBuilding.buildingName || "",
                    floor: selectedBuilding.floor ?? "",
                    latitude: selectedBuilding.latitude || "",
                    longitude: selectedBuilding.longitude || "",
                    active: selectedBuilding.active ?? false,

                }}
                validationSchema={validationSchema}
                onSubmit={handleUpdateBuilding}
            >
                {({ resetForm,values, setFieldValue }) => (
                    <Form>
                        <ModalBody>
                            <BuildingFormFields mapKey={mapKey} values={values}
                                setFieldValue={setFieldValue} isEdit={true}/>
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

// مودال نمایش لوکیشن با استفاده از سرویس نقشه‌ی نشان (Neshan Static Map API)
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
                        مختصات معتبری برای این ساختمان ثبت نشده است.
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

export const BuildingList = ({ data }) => {
    const [currentPage, setCurrentPage] = useState(0);
    const [searchValue, setSearchValue] = useState("");
    const [filteredData, setFilteredData] = useState([]);
    const [detailsModal, setDetailsModal] = useState(false);
    const [selectedDetails, setSelectedDetails] = useState(null);
    const [addModal, setAddModal] = useState(false);
    const [updateModal, setUpdateModal] = useState(false);
    const [locationModal, setLocationModal] = useState(false);
    const [selectedBuilding, setSelectedBuilding] = useState(null);
    const [selectedLocation, setSelectedLocation] = useState(null);

    const { mutate: addBuilding } = useCreateBuilding();
    const { mutate: updateBuilding } = useUpdateBuilding();

    const handleAddModal = () => {
        setAddModal(!addModal);
    };

    const handleUpdateModal = (row = null) => {
        setSelectedBuilding(row);
        setUpdateModal(!updateModal);
    };
    const handleDetailsModal = (row = null) => {
        setSelectedDetails(row);
        setDetailsModal(!detailsModal);
    };
    const handleLocationModal = (row = null) => {
        setSelectedLocation(row);
        setLocationModal(!locationModal);
    };

    const handleAddBuilding = (values, { resetForm }) => {
        addBuilding(values, {
            onSuccess: () => {
                resetForm();
                handleAddModal();
                toast.success("ساختمان با موفقیت اضافه شد");
            },
        });

        resetForm();
        handleAddModal();
    };

    const handleUpdateBuilding = (values, { resetForm }) => {
        const data = {
            id: selectedBuilding.id,
            ...values,
        };
        updateBuilding(data, {
            onSuccess: () => {
                resetForm();
                handleUpdateModal();
                toast.success("ساختمان با موفقیت ویرایش شد");
            },
        });

        resetForm();
        handleUpdateModal();
    };
    const tableData =
        data?.slice().reverse().map((item) => ({
            id: item.id,
            buildingName: item.buildingName,
            floor: item.floor,
            latitude: item.latitude,
            longitude: item.longitude,
            active: item.active,
        })) || [];

    const finalData = searchValue ? filteredData : tableData;

    const totalBuildings = tableData.length;

    const columns = [
        {
            name: "نام ساختمان",
            selector: (row) => row.buildingName,
            sortable: true,
            minWidth: "220px",
        },
        {
            name: "تعداد طبقات",
            selector: (row) => row.floor,
            sortable: true,
            width: "130px",
        },
        {
            name: "وضعیت",
            selector: (row) => row.active,
            sortable: true,
            width: "110px",
            cell: (row) => (
                <Badge color={row.active ? "light-success" : "light-secondary"} pill>
                    {row.active ? "فعال" : "غیرفعال"}
                </Badge>
            ),
        },
        {
            name: "عملیات",
            allowOverflow: true,
            minWidth: "200px",
            cell: (row) => (
                <div className="d-flex">

                    <Button.Ripple
                        color="flat-info"
                        className="btn-icon"
                        title="مشاهده جزئیات"
                        onClick={() => handleDetailsModal(row)}
                    >
                        <FileText size={15} />
                    </Button.Ripple>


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
                        title="نمایش لوکیشن"
                        disabled={!isValidCoordinate(row.latitude, row.longitude)}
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
            const buildingName = item.buildingName?.toLowerCase() || "";
            const id = String(item.id || "").toLowerCase();
            return buildingName.includes(value) || id.includes(value);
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
        const keys = tableData.length ? Object.keys(tableData[0]) : [];
        result = "";
        result += keys.join(columnDelimiter);
        result += lineDelimiter;

        array.forEach((item) => {
            let ctr = 0;
            keys.forEach((key) => {
                if (ctr > 0) result += columnDelimiter;
                result += item[key];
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

        const filename = "building-list.csv";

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
                            statTitle="تعداد کل ساختمان‌ها"
                            icon={<Home size={20} />}
                            renderStats={<h3 className="fw-bolder mb-75">{totalBuildings}</h3>}
                        />
                    </Col>
                </Row>
            </div>

            <Card>
                <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
                    <CardTitle tag="h4">لیست ساختمان‌ها</CardTitle>
                    <div className="d-flex mt-md-0 mt-1">
                        <Button
                            color="primary"
                            className="me-1"
                            onClick={() => handleAddModal()}
                        >
                            <Plus size={15} />
                            <span className="align-middle ms-50">افزودن ساختمان</span>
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

            <AddBuildingModal
                open={addModal}
                handleModal={handleAddModal}
                handleAddBuilding={handleAddBuilding}
            />

            <UpdateBuildingModal
                open={updateModal}
                handleModal={handleUpdateModal}
                handleUpdateBuilding={handleUpdateBuilding}
                selectedBuilding={selectedBuilding}
            />

            <LocationModal
                open={locationModal}
                handleModal={handleLocationModal}
                selectedLocation={selectedLocation}
            />
            <BuildingDetailsModal
                open={detailsModal}
                handleModal={() => setDetailsModal(false)}
                selectedBuilding={selectedDetails}
            />
        </Fragment>
    );
};

export default BuildingList;