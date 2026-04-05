import mongoose, { Schema, model, models } from 'mongoose';

export interface IProduct {
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isTrending: boolean;
  isRecommended: boolean;
}

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },
  isTrending: { type: Boolean, default: false },
  isRecommended: { type: Boolean, default: false },
}, { timestamps: true });

const Product = models.Product || model<IProduct>('Product', ProductSchema);

export default Product;
