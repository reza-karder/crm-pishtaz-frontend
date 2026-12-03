import styles from "./SmsTab.module.css";
import { useParams } from "react-router";
import { useGetCustomerProfile } from "../../../../../api/customers/queries";
import SmsCard from "./SmsCard";
import EmptyState from "../../../../common/empty-state/EmptyState";

function SmsTab() {
	const params = useParams();
	const { data } = useGetCustomerProfile(params.customerId, { refetchOnMount: true });

	if (!data.customer.sms?.length) {
		return (
			<EmptyState
				title="هیچ پیامی برای این مشتری ثبت نشده"
				subtitle="هنوز پیامکی برای این مشتری ارسال نشده"
				className={styles.empty_state}
			/>
		);
	}

	return (
		<div className={styles.wrapper}>
			<ul>
				{data.customer.sms?.reverse().map((sms) => (
					<SmsCard key={sms._id} {...sms} />
				))}
			</ul>
		</div>
	);
}

export default SmsTab;
