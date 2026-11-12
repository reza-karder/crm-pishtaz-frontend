import clsx from "clsx";
import styles from "./MessageCard.module.css";
import MessageIcon from "../../../assets/icons/message.svg?react";
import TrashIcon from "../../../assets/icons/trash.svg?react";
import { toPersianDateString } from "../../../utils/utils";
import { useGetUser } from "../../../api/user/queries";
import IconBtn from "../../ui/icon-btn/IconBtn";
import useToggle from "../../../hooks/useToggle";
import DeleteModal from "../../ui/delete-modal/DeleteModal";
import { useDeleteMessage } from "../../../api/user/mutation";
import { useParams } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import USER_KEYS from "../../../api/user/keys";

function MessageCard({ createdAt, content, sender, _id }) {
	const [isDeleteModalOpen, toggleIsDeleteModalOpen] = useToggle(false);
  const { mutateAsync, isPending } = useDeleteMessage()

  const queryClient = useQueryClient()
  const { employeeId } = useParams()
	const { data } = useGetUser();
	const role = data?.user?.role;

  const deleteMessage = async () => {
    const response = await mutateAsync({ userId: employeeId, messageId: _id })

    if(response.success) {
      queryClient.invalidateQueries({ queryKey: USER_KEYS.GET_EMPLOYEE(employeeId) })
      toast.success(response.message)
    }
  }

	return (
		<li className={clsx("paper", styles.message)}>
			<div className={styles.message__header}>
				<div className={styles.header__right}>
					<span className={styles.message__icon}>
						<MessageIcon />
					</span>
					<p className={styles.message__name}>{sender?.name || "کاربر حذف شده"}</p>
				</div>

				<div className={styles.header__left}>
					<p className={styles.message__date}>{toPersianDateString(createdAt)}</p>
					{role === "admin" && (
						<IconBtn color="danger" onClick={toggleIsDeleteModalOpen}>
							<TrashIcon />
						</IconBtn>
					)}
				</div>
			</div>

			<p className={styles.message__content}>{content}</p>

			{isDeleteModalOpen && (
				<DeleteModal
					isOpen={isDeleteModalOpen}
					onClose={toggleIsDeleteModalOpen}
					title="حذف پیام"
					messageTilte="حذف یک پیام از کارمند"
					message="عمل حذف پیام بدون بازگشت می باشد"
          onConfirm={deleteMessage}
          loading={isPending}
				/>
			)}
		</li>
	);
}

export default MessageCard;
