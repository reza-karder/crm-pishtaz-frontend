import axiosClient from "../../lib/axiosClient";

const CUSTOMER_SERVICES = {
  createCustomer: (customer) => axiosClient.post("/customers", customer),
  editCustomer: (customer) => axiosClient.put(`/customers/${customer._id}`, customer),
  getUserCustomers: (params) => axiosClient.get(`/customers/me?${params}`),
  deleteManyCustomers: (data) => axiosClient.post(`/customers/delete-many?${data.params}`, data),
  getCustomerProfile: (customerId) => axiosClient.get(`/customers/${customerId}`),
  deleteCustomer: (customerId) => axiosClient.delete(`/customers/${customerId}`),
  transferCustomer: (data) => axiosClient.post("/customers/transfer", data),
  toggleCustomerStatus: (customerId) => axiosClient.post(`/customers/${customerId}/status`),
  addProduct: ({ customerId, productData }) => axiosClient.post(`/customers/${customerId}/products`, productData),
  getAllCustomers: (params) => axiosClient(`/customers?${params}`),
  getEmployeeCustomers: (params, employeeId) => axiosClient.get(`/customers/users/${employeeId}?${params}`),
  transferMany: (data) => axiosClient.post(`/customers/transfer-many?${data.params}`, data),
  sendSignleSms: (data) => axiosClient.post(`/customers/${data.customerId}/send-sms`, { content: data.content }),
  sendManySms: (data) => axiosClient.post(`/customers/send-many-sms?${data.params}`, data)
}

export default CUSTOMER_SERVICES