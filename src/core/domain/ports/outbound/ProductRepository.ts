import { EntityManager } from "typeorm";
import { Product } from "../../entities/Product";


export interface ProductRepository {
  findAll(): Promise<Product[]>;

  findMany(ids: number[]): Promise<Product[]> 

  updateProduct(product: Product): Promise<Product>

}