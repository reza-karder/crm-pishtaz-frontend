import { useParams } from "react-router";
import { useGetEmployee } from "../../../../api/user/queries";
import { toPersianDateString } from "../../../../utils/utils";
import PageHeader from "../../../module/page-header/PageHeader";
import styles from "./EmployeeProfile.module.css";
import BackLink from "../../../common/back-link/BackLink";
import Actions from "./Actions";
import StatCard from "../../../module/stat-card/StatCard";
import PersonIcon from "../../../../assets/icons/person.svg?react";
import PhoneIcon from "../../../../assets/icons/phone.svg?react";
import EmployeeInfo from "./EmployeeInfo";
import CallChart from "../../../module/call-chart/CallChart";
import clsx from "clsx";
import MessagesList from "../../../module/messages-list/MessagesList";
import EmptyState from "../../../common/empty-state/EmptyState";
import CustomerCard from "./CustomerCard";
import LinkButton from "../../../ui/button/LinkButton";

function EmployeeProfile() {
	const params = useParams();
	const { data, isFetching } = useGetEmployee(params.employeeId);
	const { user, stats } = data || {};

	if (!isFetching && !data?.user) {
		return (
			<EmptyState
				className="paper"
				title="هیچ کارمندی یافت نشد"
				subtitle="هیچ کارمندی با آیدی مورد نظر یافت نشده است"
			/>
		);
	}

	return (
		<>
			<BackLink to="/admin/employees">بازگشت به کارمندان</BackLink>
			<PageHeader title={user?.name} subTitle={`عضویت از ${toPersianDateString(user?.createdAt)}`}>
				<Actions />
			</PageHeader>

			<section className={styles.stats_sec}>
				<StatCard
					title="تعداد مشتریان"
					value={stats.customersCount}
					Icon={PersonIcon}
					color="success"
				/>
				<StatCard title="تعداد تماس های موفق" value={stats.doneCallsCount} Icon={PhoneIcon} />
				<StatCard
					title="تعداد کل تماس ها"
					value={stats.doneCallsCount}
					Icon={PhoneIcon}
					color="warning"
				/>
			</section>

			<div className={styles.wrapper}>
				<EmployeeInfo />
				<section className={clsx("paper", styles.chart_sec)}>
					<div>
						<p className="paper__title">تماس‌ های هفته</p>
						<p className="paper__subtitle">تعداد تماس‌های انجام‌شده در ۷ روز گذشته</p>
					</div>
					<CallChart callsOfLast7Days={stats?.callsOfLast7Days} />
				</section>
			</div>

			<section className="paper">
				<div className={styles.customers__header}>
					<p className="paper__title">مشتریان</p>
					<LinkButton to={`/admin/employees/${params.employeeId}/customers`} variant="text">
						نمایش همه
					</LinkButton>
				</div>
				{user.customers.length ? (
					<ul>
						{user.customers.slice(0, 5).map((customer) => (
							<CustomerCard key={customer._id} {...customer} />
						))}
					</ul>
				) : (
					<EmptyState title="هنوز مشتری برای این کارمند ثبت نشده" />
				)}
			</section>

			<MessagesList messages={user?.messages} />
		</>
	);
}

export default EmployeeProfile;
