import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Row, Col, Card, CardBody, CardTitle, Button } from 'reactstrap'
import { Plus, Users } from 'react-feather'

export const AdminGroupList = ({ data }) => {
  const navigate = useNavigate()

  const handleCreateGroup = () => {
    navigate('/admin/groups/create')
  }

  const handleJoinGroup = (groupId) => {
    navigate(`/admin/groups/${groupId}/members`)
  }

  return (
    <div className="p-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">گروه‌ها</h4>
        <Button color="primary" onClick={handleCreateGroup}>
          <Plus size={16} className="me-1" />
          ایجاد گروه جدید
        </Button>
      </div>

      {(!data || data.length === 0) ? (
        <div className="text-center text-muted p-5">
          هیچ گروهی یافت نشد
        </div>
      ) : (
        <Row>
          {data.map((group) => (
            <Col key={group.id} md="4" sm="6" className="mb-3">
              <Card className="h-100">
                <CardBody className="d-flex flex-column justify-content-between">
                    <div className='d-flex justify-content-between align-items-center'>
                    <CardTitle tag="h5">{group.name}</CardTitle>
                    <Button color="primary" onClick={() => handleJoinGroup(group.id)}>عضو شوید</Button>
                    </div>
                  
          
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  )
}