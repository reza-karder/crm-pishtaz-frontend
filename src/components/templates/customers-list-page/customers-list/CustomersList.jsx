import clsx from "clsx";
import EmptyState from "../../../common/empty-state/EmptyState";
import CustomerRow from "./CustomerRow";
import styles from "./CustomersList.module.css";
import CounterPagination from "../../../module/counter-pagination/CounterPagination";
import { stringifyParams } from "../../../../utils/utils";
import Table from "../../../ui/table/Table";

const TABLE_HEADES = ["مشتری", "شماره تماس", "شغل", "وضعیت", "تاریخ افزودن", "جزئیات"];

function CustomersList({
	customersParams,
	selection,
	useCustomerQuery,
	queryOptions,
	customerProfileBaseUrl,
}) {
	const { params, updateParams } = customersParams;
	const { isSelected, toggleSelect, toggleSelectAll, selectionState } = selection;

	const { data } = useCustomerQuery(stringifyParams(params), ...queryOptions);
	const { customers, totalPages, totalCustomers, limit } = data || {};

	const heads = [
		<input type="checkbox" checked={selectionState.mode === "all"} onChange={toggleSelectAll} />,
		...TABLE_HEADES,
	];

	if (!data.totalCustomers) {
		return (
			<EmptyState
				className={clsx("paper", styles.empty_state)}
				title="هیچ مشتری مطابق خواست شما پیدا نشد"
				subtitle="هیچ مشتری با توجه به این فیلتر ها پیدا نشده"
			/>
		);
	}

	return (
		<section className="table_wrapper">
			<Table heads={heads} className={styles.table}>
				{customers?.map((customer) => (
					<CustomerRow
						key={customer._id}
						customer={customer}
						isSelected={isSelected(customer._id)}
						onToggleSelect={(event) => toggleSelect(event, customer._id)}
						customerProfileBaseUrl={customerProfileBaseUrl}
					/>
				))}
			</Table>

			<CounterPagination
				label="مشتری"
				limit={limit}
				totalPages={totalPages}
				currentPage={params.page}
				totalCount={totalCustomers}
				wrapperClassName={styles.pagination_wrapper}
				onChange={(page) => updateParams({ page })}
			/>
		</section>
	);
}

export default CustomersList;
