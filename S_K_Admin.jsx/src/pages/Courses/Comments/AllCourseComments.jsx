// AllCourseComments.jsx
import React, { useState } from 'react'
import { Alert } from 'reactstrap'
import ComponentSpinner from '../../../@core/components/spinner/Loading-spinner'
import useCourseCommentManagement from '../../../utility/hooks/useCourseCommentManagement'
import { CommentsList } from './CommentsList'

export const AllCourseComments = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchValue, setSearchValue] = useState('')
  const [acceptFilter, setAcceptFilter] = useState('') 

  const { data, isLoading, isError } = useCourseCommentManagement({
    PageNumber: currentPage,
    RowsOfPage: 10,
    Query: searchValue || undefined,
    Accept: acceptFilter,
  })

  if (!navigator.onLine) {
    return (
      <div className="p-3">
        <Alert color="warning">⚠️ اینترنت شما قطع است</Alert>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="p-3">
        <Alert color="danger">❌ مشکلی در بارگذاری اطلاعات</Alert>
      </div>
    )
  }

  return (
    <CommentsList
      data={data}
      isLoading={isLoading}
      searchValue={searchValue}
      onSearchChange={(value) => {
        setSearchValue(value)
        setCurrentPage(1)
      }}
      acceptFilter={acceptFilter}
      onAcceptFilterChange={(value) => {
        setAcceptFilter(value)
        setCurrentPage(1)
      }}
      currentPage={currentPage - 1} 
      onPageChange={(page) => setCurrentPage(page + 1)}
    />
  )
}

export default AllCourseComments