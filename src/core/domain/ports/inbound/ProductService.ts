import { Product } from "../../entities/Product";


export interface ProductService {
  getAllProducts(): Promise<Product[]>;
}