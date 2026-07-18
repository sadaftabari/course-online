import { useNavigate } from "react-router-dom";
import {
    Modal,
    ModalHeader,
    ModalBody,
    Table
} from "reactstrap";


const StudentListModal = ({
    open,
    toggle,
    students,
    loading
}) => {

    const navigate = useNavigate();

    return (

        <Modal isOpen={open} toggle={toggle} size="lg">

            <ModalHeader toggle={toggle}>
                لیست شاگردان دوره
            </ModalHeader>


            <ModalBody>

                {
                    loading ? (
                        <p>در حال دریافت اطلاعات...</p>
                    )
                        :
                        (
                            <Table>

                                <thead>
                                    <tr>
                                        <th>ایمیل</th>
                                        <th>شماره</th>
                                    </tr>
                                </thead>


                                <tbody>

                                    {
                                        students?.map(student => (

                                            <tr key={student.userId}>

                                                <td>
                                                    <span
                                                        role="button"
                                                        className="text-primary"
                                                        style={{ cursor: "pointer", textDecoration: "underline" }}
                                                        onClick={() => navigate(`/UserDetails/${student.userId}`)}
                                                    >
                                                        {student.gmail}
                                                    </span>
                                                </td>

                                                <td>
                                                    {student.phoneNumber}
                                                </td>

                                            </tr>

                                        ))
                                    }

                                </tbody>


                            </Table>
                        )

                }


            </ModalBody>

        </Modal>

    )

}


export default StudentListModal;