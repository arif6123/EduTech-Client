/* eslint-disable @typescript-eslint/no-explicit-any */

import CardRating from '@/components/ui/cardRating';
import { Link } from 'react-router';

export interface BookType {
  id?: string;
  _id?: string;
  title: string;
  author: string;
  image: string;
  category: string;
  copyType: "Softcopy" | "Hardcopy" | string;
  softPrice: number;
  hardPrice: number;
  stock: number;
  rating: number;
  language: string;
  details: string;
  publishedDate?: string;
  createdAt?: string;
  updatedAt?: string;
  reviews?: any[];
}

interface BookProps {
  book: BookType;
}

export default function Book({ book }: BookProps) {
  const bookId = book.id || book._id;
  const { title, image, hardPrice } = book;

  return (
    <Link to={`/books/${bookId}`} className="mx-auto group block w-full max-w-[280px]">
      <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-3.5 shadow-2xs hover:shadow-md hover:border-sky-300 dark:hover:border-sky-700/60 transition-all flex flex-col justify-between h-full">
        <div>
          {/* Restored previous top image mat & 3D shadow */}
          <div className="w-full h-[192px] bg-slate-200 dark:bg-slate-800 py-3 rounded-xl flex items-center justify-center overflow-hidden">
            <img
              src={image}
              alt={title}
              className="h-full w-[106.66px] mx-auto shadow-lg shadow-slate-700/60 dark:shadow-black/70 object-cover rounded-sm group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug mt-3 mb-2 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
            {title}
          </h3>
        </div>

        {/* Current bottom section (retained as requested) */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-base font-bold text-sky-600 dark:text-sky-400">
              TK {hardPrice}
            </span>
            <span className="text-xs font-semibold text-sky-600 dark:text-sky-400 group-hover:underline">
              Read Demo
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500">
            <CardRating />
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              In Stock
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
