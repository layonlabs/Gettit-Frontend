export interface ProductChoice {
  name: string;
  isActive: boolean;
}

export interface ProductOption {
  name: string;
  choices: ProductChoice[];
}

export interface AdminProduct {
  uuid: string;
  name: string;
  imageUrl: string | null;
  options: ProductOption[];
}

export type ProductName = Pick<AdminProduct, 'uuid' | 'name'>;

export interface ProductNames {
  products: ProductName[];
  hasMore: boolean;
}

export interface NewChoice {
  option: string;
  name: string;
}

export type ChoiceSwitch = NewChoice & Pick<ProductChoice, 'isActive'>;
