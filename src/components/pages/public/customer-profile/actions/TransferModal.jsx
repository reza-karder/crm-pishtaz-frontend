import Button from "../../../../ui/button/Button";
import Modal, { ModalBody, ModalFooter, ModalHeader } from "../../../../ui/modal/Modal";
import { useTransferCustomer } from "../../../../../api/customers/mutations";
import { toast } from "sonner";
import { useLocation, useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import CUSTOMER_KEYS from "../../../../../api/customers/keys";
import TransferForm from "../../../../module/transfer-form/TransferForm";
import useCustomForm from "../../../../../hooks/useCustomForm";
import { transferCustomerValidator } from "../../../../../utils/validators";

function TransferModal({ isOpen, onClose, customerId }) {
	const location = useLocation();
	const navigate = useNavigate();
	const queryClient = useQueryClient();

	const { mutateAsync: mutateTransfer, isPending: isPendingTransfer } = useTransferCustomer();

	const handleSubmit = async (data) => {
		const response = await mutateTransfer({ destinationEmployeeId: data.userId, customerId });

		if (response.success) {
			toast.success(response.message);
			onClose();
			if (!location.pathname.startsWith("/admin")) {
				navigate("/customers");
			}
			queryClient.invalidateQueries({ queryKey: CUSTOMER_KEYS.GET_CUSTOMER_PROFILE });
		}
	};
  
	const form = useCustomForm({ userId: "" }, transferCustomerValidator, handleSubmit);

	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<ModalHeader
				title="انتقال مشتری به کارمند دیگر"
				subTitle="کارمند مقصد را انتخاب کنید"
				onClose={onClose}
			/>
			<ModalBody>
				<TransferForm form={form} />
			</ModalBody>
      <ModalFooter>
				<Button onClick={form.onSubmit} loading={isPendingTransfer}>
					انتقال
				</Button>
				<Button variant="outlined" onClick={onClose}>
					انصراف
				</Button>
			</ModalFooter>
		</Modal>
	);
}

export default TransferModal;
