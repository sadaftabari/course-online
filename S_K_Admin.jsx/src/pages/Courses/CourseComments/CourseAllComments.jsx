import React, { useEffect } from 'react'
import { Alert } from 'reactstrap'
import { toast } from 'react-hot-toast'
import { useGetCommentManagement } from '../../../utility/hooks/useGetCommentManagement'
import ComponentSpinner from '../../../@core/components/spinner/Loading-spinner'

export const CourseAllComments = () => {
  const { data, isLoading, isError } = useGetCommentManagement({})
  console.log(12,data);
  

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

//   return <CourseTable apiData={data} />
}