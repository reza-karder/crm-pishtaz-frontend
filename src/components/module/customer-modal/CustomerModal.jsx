import { toast } from "sonner";
import { useCreateCustomer, useEditCustomer } from "../../../api/customers/mutations";
import useCustomerForm from "./hooks/useCustomerForm";
import Button from "../../ui/button/Button";
import Modal, { ModalBody, ModalFooter, ModalHeader } from "../../ui/modal/Modal";
import CustomerForm from "./CustomerForm";
import { useQueryClient } from "@tanstack/react-query";
import CUSTOMER_KEYS from "../../../api/customers/keys";
import USER_KEYS from "../../../api/user/keys";

function CustomerModal({ isOpen, onClose, customer, withEmployeeField }) {
	const isEditing = Boolean(customer);
	const queryClient = useQueryClient();

	const { mutateAsync: mutateCreateCustomer, isPending: isCreatingCustomer } = useCreateCustomer();
	const { mutateAsync: mutateEditCustomer, isPending: isEditingCustomer } = useEditCustomer();

	const createCustomer = async (customer) => {
		const response = await mutateCreateCustomer(customer);

		if (!response.success) {
			toast.warning(response.message);
			return;
		}

		toast.success(response.message);

		// sync new customer across the app
		queryClient.invalidateQueries({ queryKey: CUSTOMER_KEYS.GET_USER_CUSTOMERS() });
		queryClient.invalidateQueries({ queryKey: USER_KEYS.GET_USER_STATS });
    queryClient.invalidateQueries({ queryKey: CUSTOMER_KEYS.GET_ALL_CUSTOMERS() });

		onClose();
	};

	const editCustomerProfileCache = (customer) => {
		queryClient.setQueryData(CUSTOMER_KEYS.GET_CUSTOMER_PROFILE(customer._id), (prevValues) => ({
			...prevValues,
			customer,
		}));
	};

	const editCustomer = async (customer) => {
		const response = await mutateEditCustomer(customer);

		if (!response.success) {
			toast.warning(response.message);
			return;
		}

		// sync new customer across the app
		editCustomerProfileCache(response.customer);

		toast.success(response.message);
		onClose();
	};

	const handleSubmit = (customer) => {
		if (isEditing) {
			editCustomer(customer);
		} else {
			createCustomer(customer);
		}
	};

	const customerForm = useCustomerForm(customer, handleSubmit, withEmployeeField);

	return (
		<Modal onClose={onClose} isOpen={isOpen} style={{ width: "clamp(0px, 100%, 768px)" }}>
			<ModalHeader
				title="افزودن مشتری جدید"
				subTitle="اطلاعات پایه، محصولات و تماس‌های مشتری"
				onClose={onClose}
			/>
			<ModalBody>
				<CustomerForm customerForm={customerForm} withEmployeeField={withEmployeeField} />
			</ModalBody>
			<ModalFooter>
				<Button onClick={customerForm.onSubmit} loading={isCreatingCustomer || isEditingCustomer}>
					ذخیره مشتری
				</Button>
				<Button variant="outlined" onClick={onClose}>
					انصراف
				</Button>
			</ModalFooter>
		</Modal>
	);
}

export default CustomerModal;
