import { useState } from "react"
import { ConfirmLoginForm } from "./ConfirmLoginForm"
import { LoginToAccount } from "./LoginToAccount"
import { LoginToAccountwithPhone } from "./LoginToAccountwithPhone"
import { AcceptCode } from "./AcceptCode"


export const Login = () => {
    const [step, setStep] = useState(1)
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")

    return (
        <>

            {step === 1 && (<LoginToAccount setStep={setStep} setEmail={setEmail} />)}
            {step === 2 && (<LoginToAccountwithPhone setStep={setStep} setPhone={setPhone}  />)}
            {step === 3 && (<AcceptCode setStep={setStep} email={email} phone={phone} />)}
            
        </>

    )
}
