import { useEffect, useState } from "react";

import { GetCourseComments } from "../../Services/GetCourseComments";
import CourseCommentCard from "./CourseCommentCard ";

const CourseCommentsSection = ({ courseId }) => {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await GetCourseComments(courseId);
      setComments(res);
    };

    fetch();
  }, [courseId]);

  return (
    <div className="mt-10">

      <h2 className="text-xl font-bold mb-4">
        نظرات ({comments.length})
      </h2>

      <div className="flex flex-col gap-4">
        {comments.map((c) => (
          <CourseCommentCard key={c.id} comment={c} />
        ))}
      </div>

    </div>
  );
};

export default CourseCommentsSection;