import type { NewsImgType } from "./NewsImgType";
import type { NewsTextType } from "./NewsTextType";
import type { NewsUrlType } from "./NewsUrlType";

export interface NewsType {
  id: number;
  name: string;
  url: string;
  img: string;
  titleUz: string;
  titleRu: string;
  titleEn: string;
  noteUz: string;
  noteRu: string;
  noteEn: string;
  isActive: boolean;
  NewsUrl: NewsUrlType[];
  NewsImg: NewsImgType[];
  NewsText: NewsTextType[];
  createdAt: string;
  updatedAt: string;
}
