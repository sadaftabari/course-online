import React, { useEffect } from 'react'
import useCourseList from '../../utility/hooks/useCourseList'
import CourseTable from './CourseTable'
import ComponentSpinner from '../../@core/components/spinner/Loading-spinner'
import { Alert } from 'reactstrap'
import { toast } from 'react-hot-toast'

export const Courses = () => {
  const { data, isLoading, isError } = useCourseList({})
  console.log(data);
  

  if (!navigator.onLine) {
    return (
      <div className="p-3">
        <Alert color="warning">
          ⚠️ اینترنت شما قطع است
        </Alert>
      </div>
    )
  }

  if (isLoading) {
    return <ComponentSpinner />
  }

  if (isError) {
    return (
      <div className="p-3">
        <Alert color="danger">
          ❌ مشکلی در بارگذاری اطلاعات
        </Alert>
      </div>
    )
  }

  return <CourseTable apiData={data} />
}