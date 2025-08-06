'use client';

import { useCartStore } from '@/stores/useProductStore';

import { cn } from '@/lib/utils'; // Shadcn utility for className merging
import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef } from 'react';
import CartDrawer from './CustomSideBar';

// Define badge variants using class-variance-authority (Shadcn/UI pattern)
const badgeVariants = cva(
  'inline-flex items-center justify-center rounded-full border font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border-transparent  text-primary-foreground ',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        secondary: 'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
      },
      size: {
        default: 'px-2.5 py-0.5 text-xs',
        sm: 'px-2 py-0.5 text-xs',
        lg: 'px-3 py-1 text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

// Define cart badge variants for the count bubble
const cartBadgeVariants = cva(
  'absolute -top-2 -right-2 flex items-center justify-center rounded-full bg-red-500 text-white font-semibold',
  {
    variants: {
      size: {
        default: 'h-5 w-5 text-xs',
        sm: 'h-4 w-4 text-[10px]',
        lg: 'h-6 w-6 text-sm',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
);

interface CartBadgeProps extends VariantProps<typeof badgeVariants> {
  className?: string;
}

const CartBadge = forwardRef<HTMLDivElement, CartBadgeProps>(
  ({ className, variant, size, ...props }, ref) => {
    const { getTotalItems } = useCartStore();
    const itemCount = getTotalItems();

    return (
      <div className={cn('relative inline-flex items-center', className)} ref={ref} {...props}>
        <div className={cn(badgeVariants({ variant, size }))}>
          <CartDrawer />
        </div>
        {itemCount > 0 && (
          <span className={cn(cartBadgeVariants({ size }))}>{itemCount}</span>
        )}
      </div>
    );
  }
);

CartBadge.displayName = 'CartBadge';

export { badgeVariants, CartBadge, cartBadgeVariants };
