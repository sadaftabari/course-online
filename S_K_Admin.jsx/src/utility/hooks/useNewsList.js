import { useQuery } from '@tanstack/react-query'
import { getNews } from '../../services/getNews'

const useNewsList = ({ PageNumber, RowsOfPage, Query }) => {
  return useQuery({
    queryKey: ['newsList', PageNumber, RowsOfPage, Query],
    queryFn: () => getNews({ pageNumber: PageNumber, rowsOfPage: RowsOfPage, query: Query }),
    keepPreviousData: true,
  })
}

export default useNewsList