import { categories, collections, products } from "@/content/catalog";
import type { Category, Collection, Product } from "@/types/catalog";
export interface ProductRepository { list(): Promise<Product[]>; bySlug(slug: string): Promise<Product | null>; byId(id: string): Promise<Product | null> }
export interface CollectionRepository { list(): Promise<Collection[]>; bySlug(slug: string): Promise<Collection | null> }
export interface CategoryRepository { list(): Promise<Category[]> }
export const productRepository: ProductRepository = { async list() { return products }, async bySlug(slug) { return products.find(p => p.slug === slug) ?? null }, async byId(id) { return products.find(p => p.id === id) ?? null } };
export const collectionRepository: CollectionRepository = { async list() { return collections }, async bySlug(slug) { return collections.find(c => c.slug === slug) ?? null } };
export const categoryRepository: CategoryRepository = { async list() { return categories } };
