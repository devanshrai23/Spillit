import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
	"group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent text-base font-semibold whitespace-nowrap transition-[background-color,color,transform] duration-150 ease-spill outline-none select-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:not-aria-[haspopup]:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
	{
		variants: {
			variant: {
				default: 'bg-primary text-primary-foreground hover:bg-cherry-deep',
				ink: 'bg-ink text-white hover:bg-[#263a66]',
				outline: 'border-ink bg-transparent text-ink hover:bg-ink hover:text-white',
				secondary: 'bg-secondary text-secondary-foreground hover:bg-muted',
				ghost: 'hover:bg-ink/10',
				destructive: 'bg-cherry-deep text-white hover:bg-ink',
				link: 'text-primary underline-offset-4 hover:underline',
			},
			size: {
				default: 'h-11 gap-2 px-5',
				sm: 'h-9 gap-1.5 px-4 text-sm',
				lg: 'h-13 gap-2 px-7 text-lg',
				icon: 'size-11',
				'icon-sm': 'size-9',
			},
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	},
);

function Button({
	className,
	variant = 'default',
	size = 'default',
	...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
	return (
		<ButtonPrimitive
			data-slot="button"
			className={cn(
				buttonVariants({ variant, size, className }),
			)}
			{...props}
		/>
	);
}

export { Button, buttonVariants };
