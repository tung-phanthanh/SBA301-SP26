export interface Account {
  accountId: number;
  accountEmail: string;
  accountName: string;
  accountRole: number; // 1 ADMIN, 2 STAFF
  role?: string;
  accountPassword?: string;
}

export interface Category {
  categoryId: number;
  categoryName: string;
  categoryDescription: string;
  parentCategoryId?: number | null;
  isActive: boolean;
}

export interface Tag {
  tagId: number;
  tagName: string;
  note: string;
}

export interface News {
  newsArticleId: number;
  newsTitle: string;
  headline: string;
  newsContent: string;
  newsSource: string;
  category: Category;
  newsStatus: boolean;
  createdDate?: string;
  createdById?: number;
  updatedById?: number;
  modifiedDate?: string;
  tags?: Tag[];
}
