import { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const base = "px-6 py-3 rounded-xl font-medium transition";
  const variants: Record<Variant, string> = {
    primary: "bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90",
    secondary: "border border-white/20 hover:bg-white/10",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
