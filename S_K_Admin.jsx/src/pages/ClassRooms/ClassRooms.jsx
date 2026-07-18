import React, { useEffect } from 'react'
import { Alert } from 'reactstrap'
import { toast } from 'react-hot-toast'
// import { BuildingList } from './BuildingList'
import ComponentSpinner from '../../@core/components/spinner/Loading-spinner'
import { useClassRoom } from '../../utility/hooks/useClassRoom'
import { ClassRoomList } from './ClassRoomList'

export const ClassRooms = () => {
  const { data, isLoading, isError } = useClassRoom()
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

  return <ClassRoomList data={data} />
}