import { useQueryClient } from "@tanstack/react-query";
import { useTransferManyCustomers } from "../../../api/customers/mutations";
import { toast } from "sonner";
import CUSTOMER_KEYS from "../../../api/customers/keys";
import { transferCustomerValidator } from "../../../utils/validators";
import useCustomForm from "../../../hooks/useCustomForm";
import Modal, { ModalBody, ModalFooter, ModalHeader } from "../../ui/modal/Modal";
import TransferForm from "../../module/transfer-form/TransferForm";
import Button from "../../ui/button/Button";
import { useLocation, useParams } from "react-router";
import { stringifyParams } from "../../../utils/utils";

function TransferModal({ isOpen, onClose, selectionState, cancelSelection, customersParams }) {
	const queryClient = useQueryClient();
	const location = useLocation();
	const params = useParams();

	const { mutateAsync: mutateTransfer, isPending: isPendingTransfer } = useTransferManyCustomers();

  const syncData = () => {
		queryClient.invalidateQueries([
			{ queryKey: CUSTOMER_KEYS.GET_USER_CUSTOMERS(stringifyParams(params)), },
			{ queryKey: CUSTOMER_KEYS.GET_EMPLOYEE_CUSTOMERS(stringifyParams(params)) },
			{ queryKey: CUSTOMER_KEYS.GET_ALL_CUSTOMERS(stringifyParams(params)) },
		]);
	};

	const handleSubmit = async (data) => {
		const reqBody = {
			destinationEmployeeId: data.userId,
			segment: location.pathname.startsWith("/admin/customers") ? "all" : "user",
			employeeId: params.employeeId,
			params: customersParams,
			...selectionState,
		};
		const response = await mutateTransfer(reqBody);

		if (response.success) {
			toast.success(response.message);
			syncData()
			cancelSelection();
			onClose();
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
