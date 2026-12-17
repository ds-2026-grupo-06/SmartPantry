import type { EntityDto } from '@abp/ng.core';

export interface ExternalProductDto extends EntityDto<string> {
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

export interface GetProductByBarcodeDto {
  barcode: string;
}
