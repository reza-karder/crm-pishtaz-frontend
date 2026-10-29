import { useParams } from "react-router";
import { useAddMessage } from "../../../../api/user/mutation";
import useCustomForm from "../../../../hooks/useCustomForm";
import { UserMessageSchema } from "../../../../utils/validators";
import Button from "../../../ui/button/Button";
import Modal, { ModalBody, ModalFooter, ModalHeader } from "../../../ui/modal/Modal";
import TextArea from "../../../ui/text-area/TextArea";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import USER_KEYS from "../../../../api/user/keys";
import FormField from "../../../ui/form-field/FormField";

function MessageModal({ isOpen, onClose }) {
  const params = useParams()
  const queryClient = useQueryClient()
  const { mutateAsync, isPending } = useAddMessage()

	const addMessage = async (messageData) => {
    const response = await mutateAsync({ userId: params.employeeId,  messageData})

    if(response.success) {
      queryClient.invalidateQueries({ queryKey: USER_KEYS.GET_EMPLOYEE(params.employeeId) })
      toast.success(response.message)
      onClose()
    }
  };
  
	const { getFieldProps, getErrorMessage, onSubmit } = useCustomForm({ content: "" }, UserMessageSchema, addMessage);

	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<ModalHeader
				title="افزودن پیام"
				subTitle="امور خود را از طریق پیام برسانید"
				onClose={onClose}
			/>
			<ModalBody>
				<form onSubmit={onSubmit}>
					<FormField label="متن" required id="content" error={getErrorMessage("content")}>
            <TextArea
						placeholder="متن پیام را بنویسید"
						style={{ height: "150px" }}
            error={getErrorMessage("content")}
						{...getFieldProps("content")}
					/>
          </FormField>
				</form>
			</ModalBody>
			<ModalFooter>
				<Button onClick={onSubmit} loading={isPending}>ذخیره</Button>
				<Button variant="outlined">انصراف</Button>
			</ModalFooter>
		</Modal>
	);
}

export default MessageModal;
