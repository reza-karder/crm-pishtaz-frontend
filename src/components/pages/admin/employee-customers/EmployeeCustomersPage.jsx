import { useParams } from "react-router";
import { useGetEmployeeCustomers } from "../../../../api/customers/queries";
import CustomersListTemplate from "../../../templates/customers-list-page/CustomersListTemplate";
import PageHeader from "../../../module/page-header/PageHeader";
import { useGetEmployee } from "../../../../api/user/queries";
import BackLink from "../../../common/back-link/BackLink";

function EmployeeCustomersPage() {
	const params = useParams();
	const { data } = useGetEmployee(params.employeeId);

	return (
		<>
			<PageHeader title={`مشتریان ${data?.user?.name}`}>
				<BackLink to={`/admin/employees/${data?.user?._id}`} style={{ marginBlockEnd: 0 }}>
					بازگشت به پروفایل
				</BackLink>
			</PageHeader>
			<CustomersListTemplate
				customerProfileBaseUrl="/admin/customers"
				useCustomerQuery={useGetEmployeeCustomers}
				queryOptions={[params.employeeId]}
			/>
		</>
	);
}

export default EmployeeCustomersPage;
