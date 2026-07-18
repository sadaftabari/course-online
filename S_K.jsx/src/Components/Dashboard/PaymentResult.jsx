import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { StepTwoToPay } from "../../Services/StepTwoToPay";

export default function PaymentResult() {
  const navigate = useNavigate();

  useEffect(() => {
    const verify = async () => {
      try {
        const params = new URLSearchParams(window.location.search);

        const authority = params.get("Authority");
        const status = params.get("Status");
        const reserveId = localStorage.getItem("paymentReserveId");

        if (status !== "OK") {
          console.log("پرداخت توسط کاربر لغو شده است.");
          navigate("/dashboard/MyCourses");
          return;
        }

        if (!authority || !reserveId) {
          console.log("Authority یا ReserveId موجود نیست.");
          navigate("/dashboard/MyCourses");
          return;
        }

        await StepTwoToPay({
          reserveId,
          Authority: authority,
        });

        localStorage.removeItem("paymentReserveId");

        // پرداخت موفق
        navigate("/dashboard/MyCourses", {
          replace: true,
        });
      } catch (error) {
        console.log("Payment verify error:", error);

        navigate("/dashboard/MyCourses", {
          replace: true,
        });
      }
    };

    verify();
  }, [navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <h2 className="text-xl font-bold">
        در حال تایید پرداخت...
      </h2>
    </div>
  );
}