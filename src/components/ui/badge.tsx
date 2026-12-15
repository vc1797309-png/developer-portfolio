import * as React from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const badgeVariants = cva(
  // Keep labels on one line and use the shared hover-elevation effect.
  'whitespace-nowrap inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2' +
    ' hover-elevate ',
  {
    variants: {
      variant: {
        default:
          // Keep shadows subtle because the shared hover effect lifts the badge.
          'border-transparent bg-primary text-primary-foreground shadow-xs',
        secondary:
          // The shared hover effect handles interaction styling.
          'border-transparent bg-secondary text-secondary-foreground',
        destructive:
          // Keep the destructive badge shadow subtle.
          'border-transparent bg-destructive text-destructive-foreground shadow-xs',
        // Use the shared outline color token.
        outline: 'text-foreground border [border-color:var(--badge-outline)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
