import { useQuery } from '@tanstack/react-query'
import { getCourseGroup } from '../../services/getCourseGroup'

const useCourseGroups = ({ pageNumber, rowsOfPage, query }) => {
  return useQuery({
    queryKey: ['course-groups', pageNumber, rowsOfPage, query],
    queryFn: () => getCourseGroup({ pageNumber, rowsOfPage, query }),
    keepPreviousData: true,

  })
}

export default useCourseGroups