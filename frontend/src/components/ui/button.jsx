import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
const buttonVariants = cva('inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50', {
  variants: {
    variant: {
      primary: 'bg-primary-500 text-white hover:bg-primary-600 active:scale-[0.98]',
      secondary: 'bg-background-tertiary text-white border border-border hover:bg-background-hover hover:border-primary-500',
      destructive: 'bg-error text-white hover:bg-red-600 active:scale-[0.98]',
      outline: 'border border-border bg-transparent hover:bg-background-tertiary text-foreground',
      ghost: 'hover:bg-background-tertiary text-foreground-secondary hover:text-foreground',
      link: 'text-primary-500 underline-offset-4 hover:underline'
    },
    size: {
      sm: 'h-8 px-3 text-xs',
      md: 'h-10 px-4',
      lg: 'h-12 px-6 text-base',
      icon: 'h-10 w-10'
    }
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md'
  }
});
const Button = /*#__PURE__*/React.forwardRef(({
  className,
  variant,
  size,
  asChild = false,
  isLoading,
  children,
  disabled,
  ...props
}, ref) => {
  const Comp = asChild ? Slot : 'button';
  return /*#__PURE__*/_jsx(Comp, {
    className: cn(buttonVariants({
      variant,
      size,
      className
    })),
    ref: ref,
    disabled: disabled || isLoading,
    ...props,
    children: isLoading ? /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsxs("svg", {
        className: "animate-spin h-4 w-4",
        viewBox: "0 0 24 24",
        children: [/*#__PURE__*/_jsx("circle", {
          className: "opacity-25",
          cx: "12",
          cy: "12",
          r: "10",
          stroke: "currentColor",
          strokeWidth: "4",
          fill: "none"
        }), /*#__PURE__*/_jsx("path", {
          className: "opacity-75",
          fill: "currentColor",
          d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        })]
      }), /*#__PURE__*/_jsx("span", {
        children: "\u0110ang x\u1EED l\xFD..."
      })]
    }) : children
  });
});
Button.displayName = 'Button';
export { Button, buttonVariants };