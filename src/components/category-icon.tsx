import type { FC } from 'react';
import {
  ShoppingCart,
  Clapperboard,
  Zap,
  Car,
  Home,
  Landmark,
  ShoppingBag,
  UtensilsCrossed,
  Plane,
  Receipt,
  HeartPulse,
  GraduationCap,
  TrendingUp,
  User,
  Gift,
  MoreHorizontal,
  type LucideProps,
} from 'lucide-react';
import type { Category } from '@/types';

const iconMap: Record<Category, React.ElementType<LucideProps>> = {
  Groceries: ShoppingCart,
  Entertainment: Clapperboard,
  Utilities: Zap,
  Transportation: Car,
  Rent: Home,
  Salary: Landmark,
  Shopping: ShoppingBag,
  Restaurants: UtensilsCrossed,
  Travel: Plane,
  Bills: Receipt,
  Healthcare: HeartPulse,
  Education: GraduationCap,
  Investments: TrendingUp,
  Personal Care: User,
  Gifts: Gift,
  Other: MoreHorizontal,
};

interface CategoryIconProps extends LucideProps {
  category: Category;
}

export const CategoryIcon: FC<CategoryIconProps> = ({ category, ...props }) => {
  const Icon = iconMap[category] || MoreHorizontal;
  return <Icon {...props} />;
};
