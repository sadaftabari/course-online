import React, { useEffect } from 'react'
import { Alert } from 'reactstrap'
import { toast } from 'react-hot-toast'
import ComponentSpinner from '../../../@core/components/spinner/Loading-spinner'
import { useCourseReserve } from '../../../utility/hooks/useCourseReserve'
import CourseReserveList from './CourseReserveList'

export const CourseReserves = () => {
const { data, isLoading, isError } = useCourseReserve();

console.log(32,data);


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

  return <CourseReserveList data={data} />
}