const CUSTOMER_KEYS = {
  CREATE_CUSTOMER: ["customers", "create"],
  EDIT_CUSTOMER: ["customer", "edit"],
  GET_USER_CUSTOMERS: (...options) => ["customers", "user", ...options],
  DELETE_MANY_CUSTOMERS: ["customers", "delete", "many"],
  GET_CUSTOMER_PROFILE: (customerId) => ["customers", "single", customerId],
  DELETE_CUSTOMER: ["customer", "delete"],
  TRANSFER_CUSTOMER: ["customer", "transfer"],
  TOGGLE_CUSTOMER_STATUS: ["customer", "status"],
  ADD_PRODUCT: ["customer", "product"]
}

export default CUSTOMER_KEYS