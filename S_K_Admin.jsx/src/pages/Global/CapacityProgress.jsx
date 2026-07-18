import { Progress } from "reactstrap";

export function CapacityProgress({ course }) {
  const percent =
    course.capacity > 0
      ? (course.courseStudent.length / course.capacity) * 100
      : 0;

  return (
    <div>
      <div className="d-flex justify-content-between mb-1">
      
<small   style={{ cursor: "pointer" }} title={course.courseStudent.length}>
  {percent.toFixed(0)}%
</small>
          <small>{course.capacity}</small>
      </div>

      <Progress value={percent} />
    </div>
  );
}