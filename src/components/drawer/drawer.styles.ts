import { tv } from 'tailwind-variants'
import { panelMotion } from '@/styles/motion'

export const drawer = tv({
  slots: {
    backdrop: '',
    base: panelMotion,
  },
  variants: {
    placement: {
      left: {
        backdrop: 'justify-start',
        base: 'h-full w-full border-r border-border rounded-r-xl motion-safe:starting:-translate-x-full motion-safe:data-[exiting=true]:-translate-x-full',
      },
      right: {
        backdrop: 'justify-end',
        base: 'h-full w-full border-l border-border rounded-l-xl motion-safe:starting:translate-x-full motion-safe:data-[exiting=true]:translate-x-full',
      },
      top: {
        backdrop: 'items-start',
        base: 'w-full border-b border-border rounded-b-xl motion-safe:starting:-translate-y-full motion-safe:data-[exiting=true]:-translate-y-full',
      },
      bottom: {
        backdrop: 'items-end',
        base: 'w-full border-t border-border rounded-t-xl motion-safe:starting:translate-y-full motion-safe:data-[exiting=true]:translate-y-full',
      },
    },
    size: {
      sm: {},
      md: {},
      lg: {},
      xl: {},
      full: {},
    },
  },
  compoundVariants: [
    { placement: ['left', 'right'], size: 'sm', class: { base: 'max-w-[20rem]' } },
    { placement: ['left', 'right'], size: 'md', class: { base: 'max-w-[24rem]' } },
    { placement: ['left', 'right'], size: 'lg', class: { base: 'max-w-[28rem]' } },
    { placement: ['left', 'right'], size: 'xl', class: { base: 'max-w-[32rem]' } },
    { placement: ['top', 'bottom'], size: 'sm', class: { base: 'max-h-[20rem]' } },
    { placement: ['top', 'bottom'], size: 'md', class: { base: 'max-h-[24rem]' } },
    { placement: ['top', 'bottom'], size: 'lg', class: { base: 'max-h-[28rem]' } },
    { placement: ['top', 'bottom'], size: 'xl', class: { base: 'max-h-[32rem]' } },
    { placement: 'left', size: 'full', class: { base: 'max-w-full rounded-none border-r-0' } },
    { placement: 'right', size: 'full', class: { base: 'max-w-full rounded-none border-l-0' } },
    { placement: 'top', size: 'full', class: { base: 'max-h-full rounded-none border-b-0' } },
    { placement: 'bottom', size: 'full', class: { base: 'max-h-full rounded-none border-t-0' } },
  ],
  defaultVariants: {
    placement: 'right',
    size: 'md',
  },
})
