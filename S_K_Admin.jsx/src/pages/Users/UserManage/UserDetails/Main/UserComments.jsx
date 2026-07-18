import {
  Badge,
  Card,
  CardBody,
  CardHeader,
  Button
} from "reactstrap";
import { CheckCircle } from "react-feather";
import useCourseCommentManagement from "../../../../../utility/hooks/useCourseCommentManagement";
import { useAcceptCourseComment } from "../../../../../utility/hooks/useAcceptCourseComment";

export default function UserComments({userId}) {


     const { data: commentsData, isLoading:commentsLoading ,error:commentsError } = useCourseCommentManagement({
            PageNumber: 1,
            RowsOfPage: 10,
            userId: userId,
            // Query: search,
            // Accept: accept,
            // TeacherId: teacherId,
    
        });

        const { mutate: acceptComment, isPending } = useAcceptCourseComment();


  const handleAccept = (commentId) => {
    acceptComment(commentId);
  };

  return (
    <Card className="shadow-sm border-0">
      <CardHeader>نظرات کاربر</CardHeader>

      <CardBody>
        {commentsLoading ? (
          <p>در حال دریافت...</p>
        ) : commentsError ? (
          <p className="text-danger">خطا در دریافت نظرات</p>
        ) : commentsData?.comments?.length ? (
          commentsData.comments.map((comment) => {
            
            return (
              <div
                key={comment.id}
                className="border rounded p-3 mb-3"
              >
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{comment.userFullName}</strong>

                    <div className="small text-muted">
                      {comment.courseTitle}
                    </div>
                  </div>

                  <Badge color={comment.accept ? "success" : "warning"}>
                    {comment.accept ? "تأیید شده" : "در انتظار"}
                  </Badge>
                </div>

                <div className="fw-bold mt-2">
                  {comment.commentTitle}
                </div>

                <div className="text-muted mt-1">
                  {comment.describe}
                </div>

                <div className="mt-2 small text-muted">
                  👍 {comment.likeCount}
                  {" | "}
                  👎 {comment.disslikeCount}
                  {" | "}
                  💬 {comment.replyCount}
                </div>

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

                <hr />

               
              </div>
            );
          })
        ) : (
          <p className="text-center text-muted">
            هنوز نظری ثبت نشده است.
          </p>
        )}
      </CardBody>
    </Card>
  );
}