import { useParams } from "react-router";
import { useGetEmployeeCustomers } from "../../../../api/customers/queries";
import CustomersListTemplate from "../../../templates/customers-list-page/CustomersListTemplate";

function EmployeeCustomersPage() {
  const params = useParams()

	return (
		<CustomersListTemplate
			customerProfileBaseUrl="/admin/customers"
			customerQuery={useGetEmployeeCustomers}
      queryOptions={[params.employeeId]}
		/>
	);
}

export default EmployeeCustomersPage;
