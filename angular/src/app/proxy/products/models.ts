import type { AuditedEntityDto } from '@abp/ng.core';

export interface CreateUpdateProductDto {
  barcode: string;
  name: string;
  brand: string;
  quantity: string;
  imageUrl?: string | null;
  nutrients: string;
  categorias?: string | null;
  ingredientes?: string | null;
  alergenos?: string | null;
  nutriScore?: string | null;
  novaGroup?: number | null;
}

export interface ProductDto extends AuditedEntityDto<string> {
  barcode?: string;
  name?: string;
  brand?: string;
  quantity?: string;
  imageUrl?: string | null;
  nutrients?: string;
  categorias?: string | null;
  ingredientes?: string | null;
  alergenos?: string | null;
  nutriScore?: string | null;
  novaGroup?: number | null;
}
