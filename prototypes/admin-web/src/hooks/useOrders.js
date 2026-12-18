import { useCallback, useState } from "react";
import { orderRepository } from "../data/repositories/order.repository.js";

export function useOrders() {
  const [orders, setOrders] = useState(() => orderRepository.getAll());

  const refreshOrders = useCallback(() => {
    setOrders(orderRepository.getAll());
  }, []);

  return { orders, refreshOrders };
}
