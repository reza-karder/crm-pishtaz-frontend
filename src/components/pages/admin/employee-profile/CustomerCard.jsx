import styles from "./CustomerCard.module.css";
import PersonIcon from "../../../../assets/icons/person.svg?react";
import ArrowIcon from "../../../../assets/icons/arrow-left.svg?react";
import clsx from "clsx";
import LinkButton from "../../../ui/button/LinkButton";

function CustomerCard({ name, _id }) {
	return (
		<li className={clsx("paper", styles.card)}>
			<div className={styles.card__right}>
				<span className={styles.card__icon}>
					<PersonIcon />
				</span>
				<p className={styles.card__name}>{name}</p>
			</div>
      <LinkButton to={`/admin/customers/${_id}`} variant="text" size="small" IconEnd={ArrowIcon}>پروفایل</LinkButton>
		</li>
	);
}

export default CustomerCard;
