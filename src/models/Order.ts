import { Schema, model, models } from 'mongoose';

export interface IOrder {
  orderId: string;
  items: Array<{ productId: Schema.Types.ObjectId; quantity: number }>;
  totalAmount: number;
  customerName: string;
  address: string;
  paymentMode: string;
}

const OrderSchema = new Schema<IOrder>({
  orderId: { type: String, required: true },
  items: [{ productId: { type: Schema.Types.ObjectId, ref: 'Product' }, quantity: Number }],
  totalAmount: { type: Number, required: true },
  customerName: { type: String, required: true },
  address: { type: String, required: true },
  paymentMode: { type: String, required: true },
}, { timestamps: true });

const Order = models.Order || model<IOrder>('Order', OrderSchema);

export default Order;
