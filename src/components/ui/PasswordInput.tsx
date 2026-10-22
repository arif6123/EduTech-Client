import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface PasswordInputProps extends React.ComponentProps<"input"> {
  className?: string;
}

export default function PasswordInput({ className, ...field }: PasswordInputProps) {
  const id = useId();
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const toggleVisibility = () => setIsVisible((prev) => !prev);

  return (
    <div className="relative">
      <Input
        id={id}
        type={isVisible ? "text" : "password"}
        className={cn(
          "pe-10 focus:ring-2 focus:ring-sky-400 focus:border-sky-400 rounded-xl dark:text-black",
          className
        )}
        placeholder="••••••••"
        {...field}
      />
      <button
        type="button"
        onClick={toggleVisibility}
        className="text-gray-400 hover:text-sky-600 dark:hover:text-sky-400 absolute inset-y-0 end-0 flex h-full w-10 items-center justify-center transition-colors cursor-pointer outline-none"
        aria-label={isVisible ? "Hide password" : "Show password"}
      >
        {isVisible ? (
          <EyeOff className="w-4 h-4" aria-hidden="true" />
        ) : (
          <Eye className="w-4 h-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
