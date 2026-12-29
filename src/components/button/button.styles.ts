import { tv } from 'tailwind-variants'
import { pressPop } from '@/styles/motion'

export const button = tv({
  base: [
    'relative inline-flex items-center justify-center gap-2',
    'font-medium whitespace-nowrap select-none',
    'outline-none transition-[background-color,color,border-color,opacity] duration-150',
    ...pressPop,
    'data-[focus-visible=true]:ring-2 data-[focus-visible=true]:ring-focus data-[focus-visible=true]:ring-offset-2 data-[focus-visible=true]:ring-offset-background',
    'data-[disabled=true]:opacity-50 data-[disabled=true]:pointer-events-none',
    'data-[loading=true]:pointer-events-none',
  ],
  variants: {
    variant: {
      solid: '',
      faded: 'border',
      outline: 'border-2 bg-transparent',
      light: 'bg-transparent',
    },
    color: {
      default: '',
      primary: '',
      secondary: '',
      success: '',
      warning: '',
      danger: '',
    },
    size: {
      sm: 'h-8 px-3 text-sm',
      md: 'h-10 px-4 text-sm',
      lg: 'h-12 px-5 text-base',
      xl: 'h-14 px-6 text-lg',
    },
    radius: {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      full: 'rounded-full',
    },
    fullWidth: {
      true: 'w-full',
    },
    isIconOnly: {
      true: 'px-0 shrink-0 aspect-square',
    },
  },
  compoundVariants: [
    // solid
    { variant: 'solid', color: 'default', class: 'bg-default text-default-foreground data-[hover=true]:opacity-90' },
    { variant: 'solid', color: 'primary', class: 'bg-primary text-primary-foreground data-[hover=true]:opacity-90' },
    { variant: 'solid', color: 'secondary', class: 'bg-secondary text-secondary-foreground data-[hover=true]:opacity-90' },
    { variant: 'solid', color: 'success', class: 'bg-success text-success-foreground data-[hover=true]:opacity-90' },
    { variant: 'solid', color: 'warning', class: 'bg-warning text-warning-foreground data-[hover=true]:opacity-90' },
    { variant: 'solid', color: 'danger', class: 'bg-danger text-danger-foreground data-[hover=true]:opacity-90' },

    // faded, a tinted background with a matching border
    { variant: 'faded', color: 'default', class: 'bg-content2 text-foreground border-border data-[hover=true]:bg-content3' },
    { variant: 'faded', color: 'primary', class: 'bg-primary/10 text-primary border-primary/30 data-[hover=true]:bg-primary/15' },
    { variant: 'faded', color: 'secondary', class: 'bg-secondary/10 text-secondary border-secondary/30 data-[hover=true]:bg-secondary/15' },
    { variant: 'faded', color: 'success', class: 'bg-success/10 text-success border-success/30 data-[hover=true]:bg-success/15' },
    { variant: 'faded', color: 'warning', class: 'bg-warning/10 text-warning border-warning/30 data-[hover=true]:bg-warning/15' },
    { variant: 'faded', color: 'danger', class: 'bg-danger/10 text-danger border-danger/30 data-[hover=true]:bg-danger/15' },

    // outline, border only until hovered
    { variant: 'outline', color: 'default', class: 'border-border text-foreground data-[hover=true]:bg-content2' },
    { variant: 'outline', color: 'primary', class: 'border-primary text-primary data-[hover=true]:bg-primary/10' },
    { variant: 'outline', color: 'secondary', class: 'border-secondary text-secondary data-[hover=true]:bg-secondary/10' },
    { variant: 'outline', color: 'success', class: 'border-success text-success data-[hover=true]:bg-success/10' },
    { variant: 'outline', color: 'warning', class: 'border-warning text-warning data-[hover=true]:bg-warning/10' },
    { variant: 'outline', color: 'danger', class: 'border-danger text-danger data-[hover=true]:bg-danger/10' },

    // light, closest thing to a text button but keeps the color
    { variant: 'light', color: 'default', class: 'text-foreground data-[hover=true]:opacity-80' },
    { variant: 'light', color: 'primary', class: 'text-primary data-[hover=true]:opacity-80' },
    { variant: 'light', color: 'secondary', class: 'text-secondary data-[hover=true]:opacity-80' },
    { variant: 'light', color: 'success', class: 'text-success data-[hover=true]:opacity-80' },
    { variant: 'light', color: 'warning', class: 'text-warning data-[hover=true]:opacity-80' },
    { variant: 'light', color: 'danger', class: 'text-danger data-[hover=true]:opacity-80' },

    // icon only buttons are square, so size drives width instead of padding
    { isIconOnly: true, size: 'sm', class: 'w-8' },
    { isIconOnly: true, size: 'md', class: 'w-10' },
    { isIconOnly: true, size: 'lg', class: 'w-12' },
    { isIconOnly: true, size: 'xl', class: 'w-14' },
  ],
  defaultVariants: {
    variant: 'solid',
    color: 'default',
    size: 'md',
    radius: 'lg',
    fullWidth: false,
    isIconOnly: false,
  },
})
