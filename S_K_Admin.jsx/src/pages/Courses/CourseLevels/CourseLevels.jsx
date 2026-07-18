import React, { useEffect } from 'react'
import { Alert } from 'reactstrap'
import { toast } from 'react-hot-toast'
import useCourseLevels from '../../../utility/hooks/useCourseLevels'
import CourseLevelList from './CourseLevelList'
import ComponentSpinner from '../../../@core/components/spinner/Loading-spinner'

export const CourseLevels = () => {
  const { data, isLoading, isError } = useCourseLevels({})
  console.log(43, data);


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

  return <CourseLevelList data={data} />
}