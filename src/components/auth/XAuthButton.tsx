import { Twitter } from "lucide-react";

interface XAuthButtonProps {
  action: "signin" | "signup";
}

export default function XAuthButton({ action }: XAuthButtonProps) {
  return (
    <button className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/20 px-6 py-3 hover:bg-white/10 transition">
      <Twitter size={20} />
      <span>Continue with X</span>
    </button>
  );
}
