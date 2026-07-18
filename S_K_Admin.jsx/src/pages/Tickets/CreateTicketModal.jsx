import { useState, useEffect } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Form,
  FormGroup,
  Label,
  Input,
  Spinner,
} from "reactstrap";
import { useCreateTicket } from "../../utility/hooks/useCreateTicket";

export default function CreateTicketModal({
  isOpen,
  onClose,
  onSuccess,
}) {
  const [problem, setProblem] = useState("");

  const { mutate, isPending } = useCreateTicket();

  useEffect(() => {
    if (!isOpen) {
      setProblem("");
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!problem.trim()) return;

    mutate(
      {
        problem,
        describe: problem,
        errorId: null,
        ticketTypeId: null,
      },
      {
        onSuccess: (data) => {
          setProblem("");
          onClose();

          if (onSuccess) {
            onSuccess(data);
          }
        },
      }
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      toggle={onClose}
      centered
    >
      <Form onSubmit={handleSubmit}>
        <ModalHeader toggle={onClose}>
          ایجاد تیکت
        </ModalHeader>

        <ModalBody>

          <p className="text-muted mb-2">
            لطفاً مشکل خود را شرح دهید.
          </p>

          <FormGroup>
            <Label for="problem">
              شرح مشکل
            </Label>

            <Input
              id="problem"
              type="textarea"
              rows="6"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="شرح مشکل خود را وارد کنید..."
            />
          </FormGroup>

        </ModalBody>

        <ModalFooter>

          <Button
            color="secondary"
            outline
            onClick={onClose}
          >
            انصراف
          </Button>

          <Button
            color="primary"
            type="submit"
            disabled={isPending || !problem.trim()}
          >
            {isPending ? (
              <>
                <Spinner size="sm" className="me-50" />
                در حال ثبت...
              </>
            ) : (
              "ثبت تیکت"
            )}
          </Button>

        </ModalFooter>
      </Form>
    </Modal>
  );
}