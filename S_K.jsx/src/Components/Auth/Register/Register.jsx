import React, { useState } from 'react'
import { CreateAccount } from './CreateAccount'
import { InformationComplete } from './InformationComplete'
import { ConfirmCode } from './ConfirmCode'

export const Register = () => {
    const [step, setStep] = useState(1)
    const [email, setEmail] = useState("")
    return (
        <>
            {step === 1 && (<CreateAccount setStep={setStep} setEmail={setEmail} />)}
            {step === 2 && (<ConfirmCode setStep={setStep} email={email}/>)}
            {step === 3 && (<InformationComplete setStep={setStep} email={email}/>)}



        </>
    )
}
