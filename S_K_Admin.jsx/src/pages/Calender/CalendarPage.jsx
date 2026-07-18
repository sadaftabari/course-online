import React from 'react'
import { useGetAdminScheduals } from '../../utility/hooks/useGetAdminScheduals';

export const CalendarPage = () => {
    const {
    data: schedules,
    isLoading,
    isError
} = useGetAdminScheduals({
  
});
console.log("schedules",schedules);

  return (
    <div>CalendarPage</div>
  )
}
