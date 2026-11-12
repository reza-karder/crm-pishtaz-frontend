import styles from "./NotFoundPage.module.css";
import NotFoundIcon from "../../../../assets/icons/not-found.svg?react";
import LinkButton from "../../../ui/button/LinkButton";

function NotFoundPage() {
	return (
		<main className={styles.main}>
			<NotFoundIcon className={styles.icon} />
			<h1 className={styles.title}>صفحه مورد نظر یافت نشد</h1>
			<LinkButton to="/" variant="text">
        بازگشت به صفحه اصلی
      </LinkButton>
		</main>
	);
}

export default NotFoundPage;
