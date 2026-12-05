import { ShoppingOrderState } from "../interfaces/ShoppingOrderState";
import { ShoppingOrder } from "./ShoppingOrder";

export class OrderRejected implements ShoppingOrderState {
  private name = 'OrderRejected';

  constructor(private order: ShoppingOrder) {}

  getName(): string {
    return this.name;
  }

  approvePayment(): void {
    console.log('Não é possível aprovar o pedido pois o mesmo já foi recusado');
  }

  rejectPayment(): void {
    console.log('Não é possível recusar o pedido pois o mesmo já foi recusado');
  }

  waitPayment(): void {
    console.log('Não é possível manter pedido pendente pois o mesmo já foi recusado');
  }

  shipOrder(): void {
    console.log('Não é possível enviar pedido com pagamento recusado');
  }
}
