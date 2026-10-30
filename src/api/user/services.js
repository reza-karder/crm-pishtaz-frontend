import axiosClient from "../../lib/axiosClient";

const USER_SERVICES = {
	getUser: () => axiosClient.get("/users/me/profile"),
	getUserStats: () => axiosClient.get("/users/me/stats"),
	getActiveUsers: () => axiosClient.get("/users/active"),
	editUser: (data) => axiosClient.patch("/users/me", data),
	changeUserPassword: (data) => axiosClient.patch("/users/me/password", data),
	getAllUsers: () => axiosClient.get("/users/all"),
	createEmployee: (data) => axiosClient.post("/users", data),
	editEmployee: (employee) => axiosClient.patch(`/users/${employee._id}`, employee),
  getEmployee: (employeeId) => axiosClient.get(`/users/${employeeId}`),
  deleteEmployee: (data) => axiosClient.post(`/users/${data.employeeId}`, data),
  addMessage: ({ userId, messageData }) => axiosClient.post(`/users/${userId}/messages`, messageData),
  deleteMessage: ({ userId, messageId }) => axiosClient.delete(`/users/${userId}/messages/${messageId}`),
  markMessageRead: (userId) => axiosClient.post(`/users/${userId}/mark-messages`)
};

export default USER_SERVICES;
