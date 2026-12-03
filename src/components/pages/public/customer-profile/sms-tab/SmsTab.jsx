import styles from "./SmsTab.module.css";
import { useParams } from "react-router";
import { useGetCustomerProfile } from "../../../../../api/customers/queries";
import SmsCard from "./SmsCard";

function SmsTab() {
	const params = useParams();
	const { data } = useGetCustomerProfile(params.customerId, { refetchOnMount: true });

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
