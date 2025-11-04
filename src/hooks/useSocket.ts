import { useEffect } from "react";
import { io } from "socket.io-client";
import { useDispatch } from "react-redux";
import { addExtraction } from "../features/extraction/extractionSlice";

export const useSocket = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const dispatch = useDispatch();

  useEffect(() => {
    const socket = io(`${API_URL}`, {
      transports: ["websocket"],
    });

    socket.on("connect", () => console.log("Connected to socket server"));
    socket.on("ocrCompleted", (data) => {
      dispatch(addExtraction(data));
    });

    return () => {
      socket.disconnect();
    };
  }, [dispatch]);
};
