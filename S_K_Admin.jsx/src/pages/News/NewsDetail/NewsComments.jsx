import React from "react";
import { Card, CardBody, CardHeader } from "reactstrap";
import { useNewsComments } from "../../../utility/hooks/useNewsComments";
import NewsCommentCard from "./NewsCommentCard";

export const NewsComments = ({ newsId }) => {
  const { data, isLoading, error } = useNewsComments(newsId);

  return (
    <Card className="shadow-sm border-0">
      <CardHeader>نظرات خبر</CardHeader>

      <CardBody>
        {isLoading ? (
          <p>در حال دریافت...</p>
        ) : error ? (
          <p className="text-danger">خطا در دریافت نظرات</p>
        ) : data?.length ? (
          data.map((comment) => (
            <NewsCommentCard key={comment.id} comment={comment} />
          ))
        ) : (
          <p className="text-center text-muted">
            هنوز نظری ثبت نشده
          </p>
        )}
      </CardBody>
    </Card>
  );
};