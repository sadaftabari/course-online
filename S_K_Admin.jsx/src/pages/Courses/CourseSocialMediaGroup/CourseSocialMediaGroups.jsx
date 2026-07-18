import React, { useEffect } from 'react'
import { Alert } from 'reactstrap'
import { toast } from 'react-hot-toast'
import CourseSocialMediaGroupList from './CourseSocialMediaGroupList'
import { useSocialMediaGroup } from '../../../utility/hooks/useSocialMediaGroup'
import ComponentSpinner from '../../../@core/components/spinner/Loading-spinner'

export const CourseSocialMediaGroups = () => {
  const { data, isLoading, isError } = useSocialMediaGroup()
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

  return <CourseSocialMediaGroupList data={data} />
}