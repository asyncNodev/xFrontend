import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export default function Input({ label, ...props }: InputProps) {
  return (
    <label className="block">
      <span className="block text-sm font-medium mb-2">{label}</span>
      <input
        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl placeholder-gray-400 focus:border-purple-500 outline-none"
        {...props}
      />
    </label>
  );
}
