export type PhotoCategory = "природа" | "місто" | "архітектура";

export type Photo = {
  id: string;
  title: string;
  category: PhotoCategory;
  /** Unsplash source for demo */
  src: string;
};

export const PHOTOS: Photo[] = [
  {
    id: "1",
    title: "Гірське озеро",
    category: "природа",
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  },
  {
    id: "2",
    title: "Нічне місто",
    category: "місто",
    src: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&q=80",
  },
  {
    id: "3",
    title: "Лісова стежка",
    category: "природа",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
  },
  {
    id: "4",
    title: "Сучасний фасад",
    category: "архітектура",
    src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80",
  },
  {
    id: "5",
    title: "Скелястий берег",
    category: "природа",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
  },
  {
    id: "6",
    title: "Вулиця з ліхтарями",
    category: "місто",
    src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f290?w=800&q=80",
  },
  {
    id: "7",
    title: "Купол собору",
    category: "архітектура",
    src: "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=800&q=80",
  },
  {
    id: "8",
    title: "Поля на заході",
    category: "природа",
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
  },
];
