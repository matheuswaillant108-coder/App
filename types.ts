
export type ClothingCategory = 'Parte de Cima' | 'Parte de Baixo' | 'Calçado' | 'Agasalho' | 'Acessório';

export interface ClothingItem {
  id: string;
  imageUrl: string;
  category: ClothingCategory;
  name: string;
  description?: string;
}

export interface UserProfile {
  name: string;
  age?: number;
  gender?: string;
  profileImageUrl?: string;
  theme?: 'light' | 'dark';
  language?: 'Qualquer' | 'Todos';
}

export interface Recommendation {
  mainLook: {
    topId?: string;
    bottomId?: string;
    shoesId?: string;
    outerwearId?: string;
    explanation: string;
  };
  altLook: {
    topId?: string;
    bottomId?: string;
    shoesId?: string;
    outerwearId?: string;
    explanation: string;
  };
}

export interface Feedback {
  recommendationId: string;
  rating: number; // 1-5
  timestamp: number;
}
