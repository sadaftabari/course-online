import React from 'react'
import { Card, CardBody, CardText, Button, Col } from 'reactstrap'
import { useGetDashboarsDatas } from '../../utility/hooks/useGetDashboarsDatas';
import DashboardUsersData from './dashboardUsersData';
import DashboardTechnologiesData from './DashboardTechnologiesData';
import DashboardStats from './DashboardStats';
import { useContext } from 'react'
import { ThemeColors } from '@src/utility/context/ThemeColors'
import { useSkin } from '@hooks/useSkin'
import CardUserRoles from './CardUserRoles'
export const Dashboard = () => {
  const { data } = useGetDashboarsDatas();
  console.log("dashboardsdata", data);
  const { colors } = useContext(ThemeColors)
  const { skin } = useSkin()
  const trackBgColor = skin === 'dark' ? '#3b4253' : '#ebe9f1'


  return (
    <>
      <div>


        
        <DashboardStats data={data} />
      </div>
      <DashboardTechnologiesData />
      <Col lg="4" md="6">
        <CardUserRoles colors={colors} trackBgColor={trackBgColor} />
      </Col>   
    </>

  )

}
