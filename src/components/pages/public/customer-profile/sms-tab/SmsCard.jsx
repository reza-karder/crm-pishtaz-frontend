import styles from "./SmsCard.module.css";
import PesronIcon from "../../../../../assets/icons/person.svg?react";
import { toPersianDateString } from "../../../../../utils/utils";

function SmsCard({ content, sender, createdAt }) {
	return (
		<li className={styles.card}>
			<div className={styles.header}>
				<div className={styles.sender}>
					<PesronIcon className={styles.icon} />
					<p className={styles.sender_name}>{sender.name || "کاربر حذف شده"}</p>
				</div>
        <p className={styles.date}>{toPersianDateString(createdAt)}</p>
			</div>
			<p className={styles.content}>{content}</p>
		</li>
	);
}

export default SmsCard;
