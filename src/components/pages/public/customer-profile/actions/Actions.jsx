import Button from "../../../../ui/button/Button";
import styles from "./Actions.module.css";
import TrashIcon from "../../../../../assets/icons/trash.svg?react";
import PenIcon from "../../../../../assets/icons/pen.svg?react";
import ArrowIcon from "../../../../../assets/icons/arrow-sync.svg?react";
import MessageIcon from "../../../../../assets/icons/message.svg?react";
import StatusSwitch from "./StatusSwitch";
import { useNavigate, useParams } from "react-router";
import { useGetCustomerProfile } from "../../../../../api/customers/queries";
import useToggle from "../../../../../hooks/useToggle";
import CustomerModal from "../../../../module/customer-modal/CustomerModal";
import DeleteModal from "../../../../ui/delete-modal/DeleteModal";
import { useAddCustomerProduct, useDeleteCustomer, useSendSignleSms } from "../../../../../api/customers/mutations";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import CUSTOMER_KEYS from "../../../../../api/customers/keys";
import TransferModal from "./TransferModal";
import plusIcon from "../../../../../assets/icons/plus.svg?react";
import { useGetProducts } from "../../../../../api/products/queries";
import ProductModal from "../../../../module/customer-modal/products-tab/ProductModal";
import CallModal from "../../../../module/customer-modal/calls-tab/CallModal";
import { useAddCall } from "../../../../../api/call/mutations";
import SmsModal from "../../../../module/sms-modal/SmsModal";

function Actions() {
	const [isEditModalOpen, toggleIsEditModalOpen] = useToggle(false);
	const [isDeleteModalOpen, toggleIsDeleteModalOpen] = useToggle(false);
	const [isTransferModalOpen, toggleIsTransferModalOpen] = useToggle(false);
	const [isProductModalOpen, toggleIsProductModalOpen] = useToggle(false);
	const [isCallModalOpen, toggleIsCallModalOpen] = useToggle(false);
	const [isSmsModalOpen, toggleIsSmsModalOpen] = useToggle(false);

	const { customerId } = useParams();
	const navigate = useNavigate();
	const queryClient = useQueryClient();

	const { mutateAsync: mutateDelete, isPending: isPendingDelete } = useDeleteCustomer();
	const { mutateAsync: mutateAddProduct, isPending: isPendingProduct } = useAddCustomerProduct();
	const { mutateAsync: mutateAddCall, isPending: isPendingCall } = useAddCall();
  const { mutateAsync: mutateSendSms, isPending: isPendingSms } = useSendSignleSms()
	const { data: productsData } = useGetProducts();

	const { data } = useGetCustomerProfile(customerId);
	const { customer } = data || {};

	const deleteCustomer = async () => {
		const response = await mutateDelete(customer._id);

		if (response.success) {
			toast.success(response.message);
			queryClient.invalidateQueries(CUSTOMER_KEYS.GET_CUSTOMER_PROFILE(customer._id));
			navigate("/customers");
		}
	};

	const addProduct = async (productData) => {
		const response = await mutateAddProduct({ productData, customerId: customerId });

		if (!response.success) {
			toast.error(response.message);
			return;
		}

		queryClient.invalidateQueries({ queryKey: CUSTOMER_KEYS.GET_CUSTOMER_PROFILE(customerId) });
		toggleIsProductModalOpen();
	};

	const addCall = async (callData) => {
		const response = await mutateAddCall({ ...callData, customer: customerId });

		if (!response.success) {
			toast.error(response.message);
			return;
		}

		queryClient.invalidateQueries({ queryKey: CUSTOMER_KEYS.GET_CUSTOMER_PROFILE(customerId) });
		toggleIsCallModalOpen();
	};

  const sendSms = async (smsData) => {
    const response = await mutateSendSms({ content: smsData.content, customerId })

    if(!response.success) {
      toast.error(response.message)
    } else {
      toast.success(response.message)
      queryClient.invalidateQueries({ queryKey: CUSTOMER_KEYS.GET_CUSTOMER_PROFILE(customerId) });
      toggleIsSmsModalOpen()
    }
  }

	return (
		<div className={styles.actions}>
			<StatusSwitch />
			<div className={styles.actions__basic}>
				<Button
					size="small"
					IconStart={plusIcon}
					variant="outlined"
					color="normal"
					onClick={toggleIsCallModalOpen}
				>
					تماس جدید
				</Button>
				<Button
					size="small"
					IconStart={plusIcon}
					variant="outlined"
					color="normal"
					onClick={toggleIsProductModalOpen}
				>
					محصول جدید
				</Button>
				<Button
					size="small"
					IconStart={MessageIcon}
					variant="outlined"
					color="normal"
					onClick={toggleIsSmsModalOpen}
				>
					پیامک
				</Button>
				<Button
					onClick={toggleIsTransferModalOpen}
					size="small"
					IconStart={ArrowIcon}
					variant="outlined"
					color="normal"
				>
					انتقال
				</Button>
				<Button
					onClick={toggleIsEditModalOpen}
					size="small"
					IconStart={PenIcon}
					variant="outlined"
					color="normal"
				>
					ویرایش
				</Button>
				<Button onClick={toggleIsDeleteModalOpen} size="small" IconStart={TrashIcon} color="danger">
					حذف
				</Button>
			</div>

			{isEditModalOpen && (
				<CustomerModal
					onClose={toggleIsEditModalOpen}
					isOpen={isEditModalOpen}
					customer={customer}
				/>
			)}

			{isDeleteModalOpen && (
				<DeleteModal
					isOpen={isDeleteModalOpen}
					onClose={toggleIsDeleteModalOpen}
					onConfirm={deleteCustomer}
					loading={isPendingDelete}
					title="حذف مشتری"
					subTitle="آیا مطمئن هستید؟ این عملیات قابل بازگشت نیست."
					messageTilte={`آیا میخواهید ${customer.name} را حذف کنید؟`}
					message="تماس‌ها، یادداشت‌ها و سفارش‌های ثبت‌شده برای این مشتری از سیستم پاک خواهد شد."
				/>
			)}

			{isTransferModalOpen && (
				<TransferModal
					isOpen={isTransferModalOpen}
					onClose={toggleIsTransferModalOpen}
					customerId={customer._id}
				/>
			)}

			{isProductModalOpen && (
				<ProductModal
					isOpen={isProductModalOpen}
					onClose={toggleIsProductModalOpen}
					products={productsData?.products}
					loading={isPendingProduct}
					onAdd={addProduct}
				/>
			)}

			{isCallModalOpen && (
				<CallModal
					isOpen={isCallModalOpen}
					onClose={toggleIsCallModalOpen}
					onAdd={addCall}
					loading={isPendingCall}
				/>
			)}

			{isSmsModalOpen && <SmsModal isOpen={isSmsModalOpen} onClose={toggleIsSmsModalOpen} onSubmit={sendSms} isPending={isPendingSms} />}
		</div>
	);
}

export default Actions;
