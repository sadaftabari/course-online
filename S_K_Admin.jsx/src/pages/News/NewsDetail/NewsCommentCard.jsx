import React from "react";
import { Badge } from "reactstrap";

export default function NewsCommentCard({ comment }) {
  return (
    <div className="border rounded p-2 mb-2">
      
      {/* header */}
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">

          <img
            src={
              comment.userPicture ||
              comment.user?.currentPictureAddress ||
              "https://via.placeholder.com/40"
            }
            alt="user"
            width="40"
            height="40"
            style={{ borderRadius: "50%" }}
          />

          <div>
            <div className="fw-bold">{comment.userFullName}</div>
            <small className="text-muted">
              {new Date(comment.inserDate).toLocaleDateString("fa-IR")}
            </small>
          </div>
        </div>

        <Badge color={comment.parentId ? "info" : "primary"}>
          {comment.parentId ? "پاسخ" : "نظر اصلی"}
        </Badge>
      </div>

      {/* title */}
      {comment.title && (
        <div className="fw-bold mt-2">{comment.title}</div>
      )}

      {/* body */}
      <div className="text-muted small mt-1">
        {comment.describe}
      </div>

      {/* actions */}
      <div className="mt-2 text-muted small d-flex gap-3">
        <span>👍 {comment.likeCount}</span>
        <span>👎 {comment.dissLikeCount}</span>
      </div>

      {/* replies placeholder */}
      <div className="mt-2 text-muted small">
        پاسخ‌ها: {comment.parentId ? "این یک پاسخ است" : "بدون پاسخ"}
      </div>
    </div>
  );
}