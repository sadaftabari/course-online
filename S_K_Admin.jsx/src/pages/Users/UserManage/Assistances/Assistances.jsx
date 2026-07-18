import React, { useEffect } from 'react'
import { Alert } from 'reactstrap'
import { toast } from 'react-hot-toast'
import { useCourseAssistance } from '../../../../utility/hooks/useCourseAssistance'
import ComponentSpinner from '../../../../@core/components/spinner/Loading-spinner'
import AssistancesList from './AssistancesList'

export const Assistances = () => {
 const { data, isLoading, isError } = useCourseAssistance();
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

  return <AssistancesList data={data} />
}