// import React from "react";
// import { Card, CardBody, Spinner, Badge } from "reactstrap";
// import { useAssistanceWork } from "../../../../utility/hooks/useAssistanceWork";
// import { useParams } from "react-router-dom";

// export default function WorkDetails() {
//     const {id}=useParams()
//   const { data, isLoading, isError } = useAssistanceWork(id);

//   // ⛔ Loading
//   if (isLoading) {
//     return (
//       <div className="text-center my-5">
//         <Spinner color="primary" />
//         <p className="mt-1">در حال دریافت وظایف...</p>
//       </div>
//     );
//   }

//   // ⛔ Error
//   if (isError || !data) {
//     return (
//       <div className="alert alert-danger">
//         خطا در دریافت اطلاعات وظایف
//       </div>
//     );
//   }

//   return (
//     <div className="container mt-2">
//       <Card className="shadow-sm border-0">
//         <CardBody>

//           {/* Title */}
//           <h4 className="mb-2 fw-bold">
//             {data.worktitle}
//           </h4>

//           {/* Description */}
//           <p className="text-muted mb-3">
//             {data.workDescribe}
//           </p>

//           {/* Info Row */}
//           <div className="d-flex flex-wrap gap-2">

//             <Badge color="light-primary">
//               شناسه دستیار: {data.assistanceId}
//             </Badge>

//             <Badge color="light-info">
//               تاریخ:{" "}
//               {data.workDate
//                 ? new Date(data.workDate).toLocaleDateString("fa-IR")
//                 : "-"}
//             </Badge>

//           </div>

//         </CardBody>
//       </Card>
//     </div>
//   );
// }