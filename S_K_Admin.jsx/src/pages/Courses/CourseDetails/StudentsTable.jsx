import { Table, Badge, Button } from "reactstrap";
import { Eye } from "react-feather";
import { useNavigate } from "react-router-dom";

export default function StudentsTable({ students }) {
  const navigate = useNavigate();

  if (!students || students.length === 0) {
    return (
      <div className="text-center text-muted py-3">
        هنوز کسی در این دوره ثبت‌نام نکرده است
      </div>
    );
  }

  return (
    <Table responsive hover>
      <thead>
        <tr>
          <th>نام</th>
          
          <th>گروه</th>
          <th>وضعیت</th>
          <th>عملیات</th>
        </tr>
      </thead>

      <tbody>
        {students.map((item) => (
          <tr key={item.id}>
            <td>
              {item.user.fName} {item.user.lName}
            </td>

           
            <td>{item.courseGroup.groupName}</td>

            <td>
              <Badge color={item.user.active ? "success" : "danger"}>
                {item.user.active ? "فعال" : "غیرفعال"}
              </Badge>
            </td>

            <td>
                <Button
  onClick={() => navigate(`/UserDetails/${item.user.id}`)}
  size="sm"
  color="primary"
>
  مشاهده
</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}