import clsx from "clsx";
import styles from "./SelectionState.module.css";
import Button from "../../ui/button/Button";
import TrashIcon from "../../../assets/icons/trash.svg?react";
import MessageIcon from "../../../assets/icons/message.svg?react";
import CrossIcon from "../../../assets/icons/cross.svg?react";
import useToggle from "../../../hooks/useToggle";
import DeleteModal from "../../ui/delete-modal/DeleteModal";
import { useDeleteManyCustomers, useSendManySms } from "../../../api/customers/mutations";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import CUSTOMER_KEYS from "../../../api/customers/keys";
import { stringifyParams } from "../../../utils/utils";
import { useLocation, useParams, useSearchParams } from "react-router";
import TransferModal from "./TransferModal";
import ArrowSyncIcon from "../../../assets/icons/arrow-sync.svg?react";
import SmsModal from "../../module/sms-modal/SmsModal";

function SelectionState({ selection, customersParams, useCustomerQuery, queryOptions }) {
	const { cancelSelection, selectionState } = selection;
	const { params } = customersParams;

	const [searchParams, setSearchParams] = useSearchParams();
	const queryClient = useQueryClient();
	const location = useLocation();
	const { employeeId } = useParams();

	const [isTransferModalOpen, toggleIsTransferModalOpen] = useToggle(false);
	const [isSmsModalOpen, toggleIsSmsModalOpen] = useToggle(false);
	const [isDeleteModalOpen, toggleIsDeleteModalOpen] = useToggle(false);

	const { mutateAsync: mutateSendSms, isPending: isPendingSms } = useSendManySms();
	const { mutateAsync: mutateDelete, isPending } = useDeleteManyCustomers();

	const { data } = useCustomerQuery(stringifyParams(params), ...queryOptions, {
		refetchOnMount: false,
	});
	const { totalCustomers } = data || {};

	const selectionCount =
		selectionState.mode === "all"
			? totalCustomers - selectionState.excludedIds.length
			: selectionState.selectedIds.length;

	const syncData = () => {
		queryClient.invalidateQueries([
			{ queryKey: CUSTOMER_KEYS.GET_USER_CUSTOMERS(stringifyParams(params)) },
			{ queryKey: CUSTOMER_KEYS.GET_EMPLOYEE_CUSTOMERS(stringifyParams(params)) },
			{ queryKey: CUSTOMER_KEYS.GET_ALL_CUSTOMERS(stringifyParams(params)) },
		]);
	};

	const deleteCustomers = async () => {
		const response = await mutateDelete({
			...selectionState,
			employeeId,
			params: stringifyParams(params),
			segment: location.pathname.startsWith("/admin/customers") ? "all" : "user",
		});

		if (response.success) {
			toast.success(response.message);
			syncData();
			searchParams.delete("page");
			setSearchParams(searchParams);
			toggleIsDeleteModalOpen();
			cancelSelection();
		}
	};

	const sendSms = async ({ content }) => {
		const response = await mutateSendSms({
			...selectionState,
			content,
			employeeId,
			params: stringifyParams(params),
			segment: location.pathname.startsWith("/admin/customers") ? "all" : "user",
		});

    if(response.success) {
      toast.success(response.message)
      toggleIsSmsModalOpen()
    }
	};

	return (
		<div className={clsx("paper", styles.selection)}>
			<p className={styles.selection__count}>{selectionCount} مشتری انتخاب شده</p>
			<div className={styles.selection__actions}>
				<Button
					size="small"
					IconStart={CrossIcon}
					variant="soft"
					color="normal"
					onClick={cancelSelection}
				>
					لغو انتخاب
				</Button>
				<Button
					size="small"
					IconStart={ArrowSyncIcon}
					variant="soft"
					color="normal"
					onClick={toggleIsTransferModalOpen}
				>
					انتقال
				</Button>
				<Button size="small" IconStart={MessageIcon} variant="soft" onClick={toggleIsSmsModalOpen}>
					ارسال پیام
				</Button>
				<Button
					size="small"
					IconStart={TrashIcon}
					variant="soft"
					color="danger"
					onClick={toggleIsDeleteModalOpen}
				>
					حذف همه
				</Button>
			</div>

			{isDeleteModalOpen && (
				<DeleteModal
					isOpen={isDeleteModalOpen}
					onClose={toggleIsDeleteModalOpen}
					title="حذف مشتری"
					subTitle="آیا مطمئن هستید؟ این عملیات قابل بازگشت نیست."
					messageTilte={`آیا از حذف ${selectionCount} مشتری انتخاب شده مطمئن  هستید؟`}
					message="تماس‌ها، یادداشت‌ها و سفارش‌های ثبت‌شده برای این مشتریان از سیستم پاک خواهد شد."
					onConfirm={deleteCustomers}
					loading={isPending}
				/>
			)}

			{isTransferModalOpen && (
				<TransferModal
					isOpen={isTransferModalOpen}
					onClose={toggleIsTransferModalOpen}
					selectionState={selection.selectionState}
					cancelSelection={cancelSelection}
					customersParams={stringifyParams(params)}
				/>
			)}

			{isSmsModalOpen && (
				<SmsModal
					isOpen={isSmsModalOpen}
					onClose={toggleIsSmsModalOpen}
					isPending={isPendingSms}
					onSubmit={sendSms}
				/>
			)}
		</div>
	);
}

export default SelectionState;
