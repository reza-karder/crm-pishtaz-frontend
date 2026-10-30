import clsx from "clsx";
import useToggle from "../../../hooks/useToggle";
import Button from "../../ui/button/Button";
import MessageCard from "./MessageCard";
import styles from "./MessagesList.module.css";
import EmptyState from "../../common/empty-state/EmptyState";

function MessagesList({ messages = [] }) {
	const [showMore, toggleShowMore] = useToggle(false);
	const slicedMessages = showMore ? messages : messages.slice(0, 5);

	return (
		<section className={clsx("paper", styles.messages_section)}>
			<div className={styles.messages__header}>
				<p className="paper__title">پیام ها</p>
				{messages.length > 5 && (
					<Button variant="text" onClick={toggleShowMore}>
						{showMore ? "نمایش کمتر" : "نمایش بیشتر"}
					</Button>
				)}
			</div>
			<ul>
				{slicedMessages.length ? (
					slicedMessages.map((message) => <MessageCard key={message._id} {...message} />)
				) : (
					<EmptyState
						title="هنوز پیامی ارسال نشده"
						subtitle="هرگونه پیامی از طرف مدیریت یا ادمین در اینجا نمایش داده میشود"
					/>
				)}
			</ul>
		</section>
	);
}

export default MessagesList;
