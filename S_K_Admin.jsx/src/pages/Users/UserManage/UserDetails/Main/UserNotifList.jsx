import { useState } from 'react'
import { Input, Button, Label, Spinner } from 'reactstrap'
import { Send } from 'react-feather'
import toast from 'react-hot-toast'
import { useAddAlert } from '../../../../../utility/hooks/useAddAlert'

export const UserNotifList = ({ userId, onSent }) => {
    const [message, setMessage] = useState('')
    const { mutate: sendAlert, isPending } = useAddAlert()

    const handleSendAlert = () => {
        const trimmed = message.trim()
        if (!trimmed || isPending || !userId) return

        sendAlert(
            {
                message: trimmed,
                userId,
            },
            {
                onSuccess: () => {
                    toast.success('پیام شما ثبت شد')
                    setMessage('')
                    onSent?.()
                },
                onError: (error) => {
                    console.error(error)
                    toast.error('ارسال پیام انجام نشد')
                },
            }
        )
    }



    return (
        <div className='d-flex flex-column gap-1'>
            <div>
                <Label className='fw-bold' for='notif-message'>
                    متن اعلان
                </Label>
                <Input
                    id='notif-message'
                    type='textarea'
                    rows='4'
                    placeholder='پیامی که می‌خواهید برای کاربر ارسال شود را بنویسید...'
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                   
                    disabled={isPending}
                    autoFocus
                />
              
            </div>

            <Button
                color='primary'
                className='w-100 d-flex align-items-center justify-content-center gap-1 mt-1'
                disabled={isPending || !message.trim()}
                onClick={handleSendAlert}
            >
                {isPending ? (
                    <Spinner size='sm' />
                ) : (
                    <>
                        <Send size={15} />
                        <span className='align-middle'>ارسال اعلان</span>
                    </>
                )}
            </Button>
        </div>
    )
}

export default UserNotifList