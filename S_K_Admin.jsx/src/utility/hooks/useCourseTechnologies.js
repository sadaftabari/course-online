import { useQuery } from '@tanstack/react-query'
import { getCourseTechnologies } from '../../services/getCourseTechnologies'

 const useCourseTechnologies = () => {
  return useQuery({
    queryKey: ['courseTechList'],
    queryFn: () => getCourseTechnologies(),
  
  })
}

export default useCourseTechnologies