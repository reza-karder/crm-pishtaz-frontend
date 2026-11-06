import clsx from "clsx";
import { useGetActiveUsers } from "../../../api/user/queries";
import Skeleton from "../../common/skeleton/Skeleton";
import FormField from "../../ui/form-field/FormField";
import styles from "./TransferForm.module.css" 

function TransferForm({ form }) {
	const { data, isPending: isPendingUsers } = useGetActiveUsers();

	const { values, getErrorMessage, setFieldValue, onSubmit } = form

	return (
		<form onSubmit={onSubmit}>
			<FormField label="کارمند مقصد" required id="user" error={getErrorMessage("userId")}>
				{isPendingUsers ? (
					<Loading />
				) : (
					<ul className={styles.users_list}>
						{data?.users.map((user) => (
							<UserItem
								key={user._id}
								user={user}
								onSelect={() => setFieldValue("userId", user._id)}
								checked={values.userId === user._id}
							/>
						))}
					</ul>
				)}
			</FormField>
		</form>
	);
}

function Loading() {
	return (
		<div className={styles.loading}>
			<Skeleton className={styles.skeleton} height={60} />
			<Skeleton className={styles.skeleton} height={60} />
			<Skeleton className={styles.skeleton} height={60} />
		</div>
	);
}

function UserItem({ user, checked, onSelect }) {
	return (
		<li className={clsx(styles.user, checked && styles.checked)}>
			<label htmlFor={user._id} className={styles.user__label}>
				<input
					type="radio"
					name="user"
					id={user._id}
					className={styles.user__radio}
					checked={checked}
					onChange={onSelect}
				/>
				<p className={styles.user__name}>{user.name}</p>
			</label>
		</li>
	);
}

export default TransferForm;
