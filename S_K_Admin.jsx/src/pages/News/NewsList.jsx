// ** React Imports
import { Fragment, useState, forwardRef, useEffect, useMemo, useRef } from 'react'
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

// ** Third Party Components
import ReactPaginate from 'react-paginate'
import DataTable from 'react-data-table-component'
import { ChevronDown, Share, Printer, FileText, File, Grid, Copy, Plus, X, MoreVertical, Archive, Trash, Edit, Eye } from 'react-feather'

// ** Reactstrap Imports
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
import useNewsList from '../../utility/hooks/useNewsList';
import AddNewsModal from './AddNewsModal';



// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef((props, ref) => (
  <div className='form-check'>
    <Input type='checkbox' ref={ref} {...props} />
  </div>
))

const NewsList = () => {

  const [pageNumber, setPageNumber] = useState(1)
  const [rowsOfPage, setRowsOfPage] = useState(10)
  const [searchValue, setSearchValue] = useState('')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false);
const toggle = () => {
  setOpen(prev => !prev);
};  const debounceRef = useRef(null)

  const navigate = useNavigate();

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)

    debounceRef.current = setTimeout(() => {
      setQuery(searchValue)
      setPageNumber(1)
    }, 500)

    return () => clearTimeout(debounceRef.current)
  }, [searchValue])

  const { data: apiData, isLoading, isFetching } = useNewsList({
    PageNumber: pageNumber,
    RowsOfPage: rowsOfPage,
    Query: query
  })


  console.log("2", apiData);
  console.log(3, apiData?.courseDtos?.length);
  const columns = [
    {
      name: "عنوان",
      selector: row => row.title,
      sortable: true
    },
    {
      name: "دسته بندی",
      selector: row => row.category,
      sortable: true
    },
    {
      name: "نویسنده",
      selector: row => row.writer
    },
    {
      name: "بازدید",
      selector: row => row.views,
      sortable: true
    },
    {
      name: "لایک",
      selector: row => row.likes
    },
    {
      name: "امتیاز",
      selector: row => row.rate
    },
    {
      name: "اسلایدر",
      cell: row => (
        <span className={`badge bg-${row.slider ? "success" : "secondary"}`}>
          {row.slider ? "بله" : "خیر"}
        </span>
      )
    },
    {
      name: "وضعیت",
      cell: row => (
        <span className={`badge bg-${row.active ? "success" : "danger"}`}>
          {row.active ? "فعال" : "غیرفعال"}
        </span>
      )
    },
    {
      name: "تاریخ",
      selector: row => row.insertDate
    },
    {
      name: "عملیات",
      cell: row => (
        <Button
          color="link"
          className="p-0"
          onClick={() => navigate(`/newsDetails/${row.id}`)}
        >
          <Eye size={16} />
        </Button>
      )
    }
  ]

  const tableData = useMemo(() =>
    apiData?.news?.map(item => ({
      id: item.id,
      title: item.title,
      category: item.newsCatregoryName,
      writer: item.addUserFullName,
      views: item.currentView,
      likes: item.currentLikeCount,
      rate: item.newsRate?.avg,
      slider: item.isSlider,
      active: item.active,
      insertDate: item.insertDate?.slice(0, 10)
    })) || [],
    [apiData])

  const totalCount = apiData?.totalCount ?? tableData.length


  const handleFilter = e => {
    setSearchValue(e.target.value)
  }

  const handlePagination = page => {
    setPageNumber(page.selected + 1)
  }

  const pageCount = Math.ceil((totalCount || 0) / rowsOfPage) || 1

  // ** Custom Pagination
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
          <CardTitle tag='h4'>لیست اخبار</CardTitle>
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

            <Button className='ms-2' color="primary" onClick={() => setOpen(true)}>
              <Plus size={15} />
              <span className='align-middle ms-50'> ایجاد خبر جدید</span>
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
      <AddNewsModal
        open={open}
        toggle={toggle}
        mode="create"
      />
    </Fragment>
  )
}

export default NewsList