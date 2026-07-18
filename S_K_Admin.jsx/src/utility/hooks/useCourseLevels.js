// utility/hooks/useCourseLevels.js
import { useQuery } from '@tanstack/react-query'
import { getCourseLevels } from '../../services/getCourseLevels'

const useCourseLevels = ({ pageNumber, rowsOfPage, query }) => {
  return useQuery({
    queryKey: ['courseLevels', pageNumber, rowsOfPage, query],
    queryFn: () => getCourseLevels({ pageNumber, rowsOfPage, query }),
    keepPreviousData: true,
  })
}

export default useCourseLevels