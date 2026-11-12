import CustomersToolbar from "./CustomersToolbar";
import SelectionState from "./SelectionState";
import CustomersList from "./customers-list/CustomersList";
import useSelection from "./hooks/useSelection";
import ErrorState from "../../common/error-state/ErrorState";
import useCustomParams from "../../../hooks/useCustomParams";
import TableLoading from "../../module/table-loading/TableLoading";
import QueryBoundary from "../../common/QueryBoundary";

const DEFAULT_PARAMS = {
	search: "",
	sort: "newest",
	purchasedProduct: "all",
	potentialProduct: "all",
	job: "all",
	status: "all",
	date: "all",
	call: "all",
	page: 1,
};

function CustomersListTemplate({ useCustomerQuery, queryOptions = [], customerProfileBaseUrl }) {
	const customersParams = useCustomParams(DEFAULT_PARAMS);
	const selection = useSelection();

	return (
		<>
			<CustomersToolbar
				customersParams={customersParams}
				cancelSelection={selection.cancelSelection}
			/>

			{selection.isSelecting && (
				<SelectionState
					useCustomerQuery={useCustomerQuery}
					queryOptions={queryOptions}
					selection={selection}
					customersParams={customersParams}
				/>
			)}

			<QueryBoundary loadingFallback={<TableLoading />} errorFallback={<ErrorState />}>
				<CustomersList
					useCustomerQuery={useCustomerQuery}
					customersParams={customersParams}
					selection={selection}
					queryOptions={queryOptions}
					customerProfileBaseUrl={customerProfileBaseUrl}
				/>
			</QueryBoundary>
		</>
	);
}

export default CustomersListTemplate;
