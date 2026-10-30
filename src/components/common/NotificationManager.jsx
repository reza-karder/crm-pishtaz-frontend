import { toast } from "sonner";
import { useGetNotifications } from "../../api/notification/query";
import { useEffect } from "react";

function hasVisitedToday() {
	const lastVisitDate = new Date(JSON.parse(localStorage.getItem("last-notification-visit")));
	const today = new Date();
	return lastVisitDate.toDateString() === today.toDateString();
}

function saveVisit() {
	const today = new Date();
	localStorage.setItem("last-notification-visit", JSON.stringify(today.toDateString()));
}

function createCallNotifMessage(unresolvedCallsCount, callsOfdayCount) {
	if (unresolvedCallsCount && callsOfdayCount) {
		return `${unresolvedCallsCount} تماس رسیدگی نشده از روز قبل و ${callsOfdayCount} تماس برای امروز داری`;
	}

	if (unresolvedCallsCount) {
		return `${unresolvedCallsCount} تماس رسیدگی نشده از روز قبل داری`;
	}

	if (callsOfdayCount) {
		return `${callsOfdayCount} تماس برای امروز داری`;
	}

	return null;
}

function showCallNotification(unresolvedCalls, callsOfDay) {
	if (!hasVisitedToday()) {
		const callNotifMessage = createCallNotifMessage(unresolvedCalls.length, callsOfDay.length);

		if (callNotifMessage) {
			toast.info(callNotifMessage, { duration: 10000 });
			saveVisit();
		}
	}
}

function findUnreadMessagesCount(messages) {
	const unreadMessages = messages.filter((message) => !message.readAt);
	return unreadMessages.length;
}

function showUnreadMessagesNotification(messages) {
	const unreadMessagesCount = findUnreadMessagesCount(messages);
	if (unreadMessagesCount) {
		toast.info(`${unreadMessagesCount} پیام جدید از طرف ادمین داری`);
	}
}

function NotificationManager() {
	const { data, isSuccess } = useGetNotifications();
	const { unresolvedCalls, callsOfDay, messages } = data?.notifications || {};

	useEffect(() => {
		if (isSuccess) {
			showCallNotification(unresolvedCalls, callsOfDay);
      showUnreadMessagesNotification(messages)
		}
	}, [isSuccess, unresolvedCalls, callsOfDay, messages]);

	return null;
}

export default NotificationManager;
