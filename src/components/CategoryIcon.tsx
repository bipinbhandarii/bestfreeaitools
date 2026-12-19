import {
  Camera,
  Code2,
  GraduationCap,
  Mic,
  Palette,
  PenTool,
  PlaySquare,
  Sparkles,
} from 'lucide-react';
import type { CategoryId } from '../types/directory';

interface CategoryIconProps {
  category: CategoryId;
  className?: string;
}

export function CategoryIcon({ category, className = 'h-4 w-4' }: CategoryIconProps) {
  switch (category) {
    case 'All':
      return <Sparkles className={className} />;
    case 'Video':
      return <PlaySquare className={className} />;
    case 'Photo':
      return <Camera className={className} />;
    case 'Writing':
      return <PenTool className={className} />;
    case 'Students':
      return <GraduationCap className={className} />;
    case 'Logo':
      return <Palette className={className} />;
    case 'Voice':
      return <Mic className={className} />;
    case 'Coding':
      return <Code2 className={className} />;
  }
}

export function getCategoryIconColor(category: CategoryId): {
  bg: string;
  text: string;
} {
  switch (category) {
    case 'All':
      return {
        bg: 'bg-blue-50 dark:bg-blue-950/70',
        text: 'text-[#2563EB] dark:text-blue-400',
      };
    case 'Video':
      return {
        bg: 'bg-violet-50 dark:bg-violet-950/70',
        text: 'text-violet-600 dark:text-violet-400',
      };
    case 'Photo':
      return {
        bg: 'bg-sky-50 dark:bg-sky-950/70',
        text: 'text-sky-600 dark:text-sky-400',
      };
    case 'Writing':
      return {
        bg: 'bg-amber-50 dark:bg-amber-950/70',
        text: 'text-amber-600 dark:text-amber-400',
      };
    case 'Students':
      return {
        bg: 'bg-emerald-50 dark:bg-emerald-950/70',
        text: 'text-emerald-600 dark:text-emerald-400',
      };
    case 'Logo':
      return {
        bg: 'bg-rose-50 dark:bg-rose-950/70',
        text: 'text-rose-600 dark:text-rose-400',
      };
    case 'Voice':
      return {
        bg: 'bg-indigo-50 dark:bg-indigo-950/70',
        text: 'text-indigo-600 dark:text-indigo-400',
      };
    case 'Coding':
      return {
        bg: 'bg-cyan-50 dark:bg-cyan-950/70',
        text: 'text-cyan-600 dark:text-cyan-400',
      };
  }
}
