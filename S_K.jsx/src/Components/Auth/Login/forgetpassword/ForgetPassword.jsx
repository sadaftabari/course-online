import React, { useState } from 'react';
import { ForgetPassEnterEmail } from './ForgetPassEnterEmail';

export const ForgetPassword = () => {
  const [emailSent, setEmailSent] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <>
      {!emailSent ? (
        <ForgetPassEnterEmail
          setEmail={setEmail}
          onSuccess={() => setEmailSent(true)}
        />
      ) : (
        <div dir="rtl" className="text-center p-6 flex flex-col gap-3">
          <h2 className="text-xl font-bold">ایمیل ارسال شد ✅</h2>
          <p className="text-gray-600">
            یک لینک بازیابی رمز عبور به آدرس <b>{email}</b> ارسال شد.
            <br />
            لطفاً ایمیل خود را بررسی کنید و روی لینک ارسالی کلیک کنید.
          </p>
        </div>
      )}
    </>
  );
};