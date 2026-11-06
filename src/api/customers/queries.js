import { useSuspenseQuery } from "@tanstack/react-query"
import CUSTOMER_KEYS from "./keys"
import CUSTOMER_SERVICES from "./services"

const useGetUserCustomers = (params, options = {}) => {
  return useSuspenseQuery({
    queryKey: CUSTOMER_KEYS.GET_USER_CUSTOMERS(params),
    queryFn: () => CUSTOMER_SERVICES.getUserCustomers(params),
    ...options
  })
}

const useGetCustomerProfile = (customerId, options = {}) => {
  return useSuspenseQuery({
    queryKey: CUSTOMER_KEYS.GET_CUSTOMER_PROFILE(customerId),
    queryFn: () => CUSTOMER_SERVICES.getCustomerProfile(customerId),
    ...options
  })
}

const useGetAllCustomers = (params, options = {}) => {
  return useSuspenseQuery({
    queryKey: CUSTOMER_KEYS.GET_ALL_CUSTOMERS(params),
    queryFn: () => CUSTOMER_SERVICES.getAllCustomers(params),
    ...options
  })
}

const useGetEmployeeCustomers = (params, employeeId, options) => {
  return useSuspenseQuery({
    queryKey: CUSTOMER_KEYS.GET_EMPLOYEE_CUSTOMERS(params, employeeId),
    queryFn: () => CUSTOMER_SERVICES.getEmployeeCustomers(params, employeeId),
    ...options
  })
}

export { useGetUserCustomers, useGetCustomerProfile, useGetAllCustomers,useGetEmployeeCustomers }