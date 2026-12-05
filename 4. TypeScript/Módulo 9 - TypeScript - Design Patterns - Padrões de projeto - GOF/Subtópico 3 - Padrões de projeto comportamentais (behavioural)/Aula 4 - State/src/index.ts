import { ShoppingOrder } from "./classes/ShoppingOrder";

const order = new ShoppingOrder(); // pendente
order.approvePayment(); // aprovado
order.waitPayment();
order.shipOrder();
order.rejectPayment();
order.approvePayment();
order.shipOrder();
