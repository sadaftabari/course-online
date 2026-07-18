import { useState } from 'react'
import { Row, Col, Input, Button, Label, Spinner } from 'reactstrap'
import { Send } from 'react-feather'
import toast from 'react-hot-toast'
import { useAddAlert } from '../../../../../utility/hooks/useAddAlert'

export const UserNotifList = ({ userId }) => {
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
                },
                onError: (error) => {
                    console.error(error)
                    toast.error('ارسال پیام انجام نشد')
                },
            }
        )
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSendAlert()
        }
    }

    return (
        <Row className='g-1 align-items-end'>
            <Col md='9' sm='12'>
                <Label className='fw-bold' for='notif-message'>
                    متن اعلان
                </Label>
                <Input
                    id='notif-message'
                    type='textarea'
                    rows='2'
                    placeholder='پیامی که می‌خواهید برای کاربر ارسال شود را بنویسید...'
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={isPending}
                />
            </Col>

            <Col md='3' sm='12' className='d-flex'>
                <Button
                    color='primary'
                    className='w-100 d-flex align-items-center justify-content-center gap-1'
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
            </Col>
        </Row>
    )
}