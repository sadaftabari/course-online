import { useQuery } from '@tanstack/react-query'
import { getCourseList } from '../../services/courseService'

const useCourseList = ({ PageNumber, RowsOfPage, Query }) => {
  return useQuery({
    queryKey: ['courseList', PageNumber, RowsOfPage, Query],
    queryFn: () => getCourseList({ pageNumber: PageNumber, rowsOfPage: RowsOfPage, query: Query }),
    keepPreviousData: true,
  })
}

export default useCourseList