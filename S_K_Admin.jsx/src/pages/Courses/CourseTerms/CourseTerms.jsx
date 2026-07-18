import React, { useEffect } from 'react'
import { Alert } from 'reactstrap'
import { toast } from 'react-hot-toast'
import ComponentSpinner from '../../../@core/components/spinner/Loading-spinner'
import { CourseTermsList } from './CourseTermsList'
import { useTermList } from '../../../utility/hooks/useTermList'

export const CourseTerms = () => {
const { data, isLoading, isError } = useTermList({});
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

  return <CourseTermsList data={data} />
}