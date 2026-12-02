import useCustomForm from "../../../hooks/useCustomForm";
import { smsSchema } from "../../../utils/validators";
import Button from "../../ui/button/Button";
import FormField from "../../ui/form-field/FormField";
import Modal, { ModalBody, ModalFooter, ModalHeader } from "../../ui/modal/Modal";
import TextArea from "../../ui/text-area/TextArea";

function SmsModal({ isOpen, onClose, onSubmit, isPending }) {
	const { getErrorMessage, getFieldProps, handleSubmit, dirty } = useCustomForm(
		{ content: "" },
		smsSchema,
		onSubmit
	);

	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<ModalHeader onClose={onClose} title="ارسال پیام" subTitle="ارسال پیام برای مشتری" />
			<ModalBody>
				<FormField label="متن پیام" id="content" required error={getErrorMessage("content")}>
					<TextArea
						error={getErrorMessage("content")}
						placeholder="متن پیام را وارد کنید"
						style={{ height: "150px" }}
						{...getFieldProps("content")}
					/>
				</FormField>
			</ModalBody>
			<ModalFooter>
				<Button isPending={isPending} onClick={handleSubmit} disabled={!dirty}>
					ارسال
				</Button>
				<Button variant="outlined" onClick={onClose}>
					انصراف
				</Button>
			</ModalFooter>
		</Modal>
	);
}

export default SmsModal;
