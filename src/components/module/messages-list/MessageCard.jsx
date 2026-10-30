import clsx from "clsx";
import styles from "./MessageCard.module.css";
import MessageIcon from "../../../assets/icons/message.svg?react";
import TrashIcon from "../../../assets/icons/trash.svg?react";
import { toPersianDateString } from "../../../utils/utils";
import { useGetUser } from "../../../api/user/queries";
import IconBtn from "../../ui/icon-btn/IconBtn";

function MessageCard({ createdAt, content, sender }) {
	const { data } = useGetUser();
	const role = data?.user?.role;

	return (
		<li className={clsx("paper", styles.message)}>
			<div className={styles.message__header}>
				<div className={styles.header__right}>
					<span className={styles.message__icon}>
						<MessageIcon />
					</span>``
					<p className={styles.message__name}>{sender.name}</p>
				</div>
        
				<div className={styles.header__left}>
					<p className={styles.message__date}>{toPersianDateString(createdAt)}</p>
					{role === "admin" && (
						<IconBtn color="danger">
							<TrashIcon />
						</IconBtn>
					)}
				</div>
			</div>

			<p className={styles.message__content}>{content}</p>
		</li>
	);
}

export default MessageCard;
