import React, { useEffect } from 'react'
import { Alert } from 'reactstrap'
import { toast } from 'react-hot-toast'
import { useBuilding } from '../../utility/hooks/useBuilding'
import ComponentSpinner from '../../@core/components/spinner/Loading-spinner'
import BuildingList from './BuildingList'

export const Buildings = () => {
  const { data, isLoading, isError } = useBuilding()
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

  return <BuildingList data={data} />
}