import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  size?: number;
  priority?: boolean;
};

export function BrandMark({ className, size = 40, priority }: Props) {
  return (
    <Image
      src="/ksenda-mark-dark.png"
      alt="Ksenda"
      width={size}
      height={Math.round(size * 0.782)}
      priority={priority}
      className={cn("select-none", className)}
    />
  );
}
