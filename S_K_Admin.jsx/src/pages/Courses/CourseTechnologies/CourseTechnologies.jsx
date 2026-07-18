import React, { useEffect } from 'react'
import { Alert } from 'reactstrap'
import { toast } from 'react-hot-toast'
import CourseTechnologyList from './CourseTechnologyList'
import { useTechs } from '../../../utility/hooks/useTechs'
import ComponentSpinner from '../../../@core/components/spinner/Loading-spinner'

export const CourseTechnologies = () => {
  const { data, isLoading, isError } = useTechs()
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

  return <CourseTechnologyList data={data} />
}