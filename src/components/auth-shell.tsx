import Image from "next/image";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { buttonVariants } from "@/components/ui/button";

export function AuthShell({
  title,
  description,
  switchHref,
  switchLabel,
  switchPrompt,
  children,
}: {
  title: string;
  description: string;
  switchHref: string;
  switchLabel: string;
  switchPrompt: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-border bg-background px-4 md:px-8">
        <Brand />
        <Link href={switchHref} className={buttonVariants({ variant: "outline" })}>
          {switchLabel}
        </Link>
      </header>
      <div className="grid flex-1 md:grid-cols-2">
        <div className="relative hidden min-h-full bg-[#121814] md:block">
          <Image
            src="/images/hero-maize-field.png"
            alt=""
            fill
            priority
            sizes="50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#121814]/70" />
        </div>
        <div className="flex justify-center px-4 py-10 md:px-8">
          <div className="my-auto w-full max-w-md">
            <h1 className="text-[22px] font-semibold md:text-2xl">{title}</h1>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
            <div className="mt-6">{children}</div>
            <p className="mt-6 text-sm text-muted-foreground">
              {switchPrompt}{" "}
              <Link href={switchHref} className="font-medium text-primary">
                {switchLabel}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
