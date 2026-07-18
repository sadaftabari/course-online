import React, { useEffect } from 'react'
import { Alert } from 'reactstrap'
import { toast } from 'react-hot-toast'
import ComponentSpinner from '../../@core/components/spinner/Loading-spinner'
import { useDepartments } from '../../utility/hooks/useDepartments'
import DepartmentList from './Departmentlist'
import { useBuilding } from '../../utility/hooks/useBuilding'

export const Departments = () => {
  const { data, isLoading, isError } = useDepartments()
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

  return <DepartmentList data={data} />
}