import DashboardIcon from "../assets/icons/dashboard-outline-rounded.svg?react";
import PeopleIcon from "../assets/icons/people.svg?react";
import PersonIcon from "../assets/icons/person.svg?react";
import BellIcon from "../assets/icons/bell.svg?react";
import CalendarIcon from "../assets/icons/calendar.svg?react";
import SuitcaseIcon from "../assets/icons/suitcase.svg?react";
import BoxIcon from "../assets/icons/box.svg?react";
import BarChartIcon from "../assets/icons/bar-chart.svg?react";
import EmployeeIcon from "../assets/icons/employee.svg?react";

const USER_LAYOUT_LINKS = [
	{ label: "داشبورد", path: "/", Icon: DashboardIcon, isExactPath: true },
	{ label: "مشتریان", path: "/customers", Icon: PeopleIcon, isExactPath: false },
	{ label: "تقویم", path: "/calendar", Icon: CalendarIcon, isExactPath: false },
	{ label: "اعلان ها", path: "/notifications", Icon: BellIcon, isExactPath: false },
	{ label: "پروفایل", path: "/profile", Icon: PersonIcon, isExactPath: false },
];

const ADMIN_LAYOUT_LINKS = [
	{ label: "داشبورد", path: "/admin", Icon: BarChartIcon, isExactPath: true },
	{ label: "محصولات", path: "/admin/products", Icon: BoxIcon, isExactPath: false },
	{ label: "مشاغل", path: "/admin/jobs", Icon: SuitcaseIcon, isExactPath: false },
	{ label: "کارمندان", path: "/admin/employees", Icon: EmployeeIcon, isExactPath: false },
	{ label: "مشتریان", path: "/admin/customers", Icon: PeopleIcon, isExactPath: false },
	{ label: "پروفایل", path: "/admin/profile", Icon: PersonIcon, isExactPath: false },
];

export { USER_LAYOUT_LINKS, ADMIN_LAYOUT_LINKS };
