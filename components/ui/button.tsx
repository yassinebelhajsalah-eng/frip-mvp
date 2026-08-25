import { cloneElement, isValidElement, type ButtonHTMLAttributes, type ReactElement, type ReactNode } from "react";
import { cn } from "@/components/ui/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "destructive";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  asChild?: boolean;
  children: ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-stone-900 text-white hover:bg-stone-800 focus-visible:outline-stone-900",
  secondary: "bg-stone-100 text-stone-900 hover:bg-stone-200 focus-visible:outline-stone-400",
  ghost: "bg-transparent text-stone-700 hover:bg-stone-100 focus-visible:outline-stone-400",
  outline: "border border-stone-300 bg-white text-stone-900 hover:bg-stone-50 focus-visible:outline-stone-400",
  destructive: "bg-rose-600 text-white hover:bg-rose-500 focus-visible:outline-rose-600",
};

export function Button({
  children,
  className,
  variant = "primary",
  type = "button",
  asChild = false,
  ...props
}: ButtonProps) {
  const mergedClassName = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
    variantStyles[variant],
    className,
  );

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ className?: string }>;

    return cloneElement(child, {
      className: cn(child.props.className, mergedClassName),
      ...props,
    });
  }

  return (
    <button
      type={type}
      className={mergedClassName}
      {...props}
    >
      {children}
    </button>
  );
}
