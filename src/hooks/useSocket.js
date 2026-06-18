import { useEffect } from "react";
import socket from "../services/socket";
import { useDispatch } from "react-redux";
import { addNotification } from "../features/notification/notificationSlice";

export const useSocket = (userId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!userId) return;

    socket.emit("join_room", userId);

    socket.on("receive_notification", (data) => {
      dispatch(addNotification(data));
    });

    return () => {
      socket.off("receive_notification");
    };
  }, [userId]);
};