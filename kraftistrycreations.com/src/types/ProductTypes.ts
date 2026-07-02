export interface EtsyData {
  data: EtsyDataSetup
};

export interface EtsyDataSetup {
  bio: {},
  posts: [{}],
  solution_info: {},
  settings: {},
  css: string, 
}

export interface EtsyProduct {
  id: string | number,
  link: string,
  title: string,
  image: string,
  price: string | number,
  is_best_seller: boolean,
  category?: string,
}

export interface Products {
  products: Product[],
};

export interface Product {
  id: number,
  title: string,
  description: string,
  category: number | string,
  price: number,
  quantity: number,
  length: number | string,
  weight: number | string,
  primaryColor: string,
  secondaryColor: string,
  hasVariations: boolean,
  variations: number | string | undefined,
  materials: number | string,
  tags: number | string,
  imageDir: string,
};

export interface Categories {
  categories: Category[] | null,
}

export interface Category {
  id: number,
  name: string,
  image: string,
  description: string,
}

export interface Tags {
  tags: Tag[] | null,
}

export interface Tag {
  id: number,
  name: string,
  description: string,
}
