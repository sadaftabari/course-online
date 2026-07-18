import {
  Badge,
  Card,
  CardBody,
  CardHeader,
  Button,
} from "reactstrap";
import { CheckCircle } from "react-feather";
import { useCourseReplyComments } from "../../../utility/hooks/useCourseReplyComments";
import { useAcceptCourseComment } from "../../../utility/hooks/useAcceptCourseComment";

export default function CourseComments({
  commentdata,
  commentisLoading,
  commenterror,
  courseId,
}) {
  const { data, isLoading, error } = useCourseReplyComments(
    commentdata?.[0]?.courseId,
    commentdata?.[0]?.id
  );

  console.log(222222222, data);

  const { mutate: acceptComment, isPending } = useAcceptCourseComment();

  const handleAccept = (commentId) => {
    acceptComment(commentId);
  };

  return (
    <Card className="shadow-sm border-0">
      <CardHeader>نظرات دوره</CardHeader>

      <CardBody>
        {commentisLoading ? (
          <p>در حال دریافت...</p>
        ) : commenterror ? (
          <p className="text-danger">خطا در دریافت نظرات</p>
        ) : commentdata?.length ? (
          commentdata.map((comment) => (
            <div key={comment.id} className="border rounded p-2 mb-2">
              <div className="d-flex justify-content-between">
                <strong>{comment.author}</strong>

                <Badge color={comment.accept ? "success" : "warning"}>
                  {comment.accept ? "تأیید شده" : "در انتظار"}
                </Badge>
              </div>

              <div className="fw-bold mt-1">{comment.title}</div>

              <div className="text-muted small">{comment.describe}</div>

              <div className="mt-1 text-muted">
                👍 {comment.likeCount} | 👎 {comment.disslikeCount}
              </div>

              <div className="mt-1 text-muted">پاسخ‌ها</div>

              {!comment.accept && (
                <Button
                  color="success"
                  size="sm"
                  className="mt-2"
                  disabled={isPending}
                  onClick={() => handleAccept(comment.id)}
                >
                  <CheckCircle size={14} className="me-50" />
                  تأیید کامنت
                </Button>
              )}
            </div>
          ))
        ) : (
          <p className="text-center text-muted">هنوز نظری ثبت نشده</p>
        )}
      </CardBody>
    </Card>
  );
}