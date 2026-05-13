"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn("border-b border-[var(--color-line)]", className)}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "group flex flex-1 items-start justify-between gap-6 py-7 text-left text-[var(--color-fg)] transition-colors hover:text-[var(--color-brand-hi)] [&[data-state=open]]:text-[var(--color-fg)]",
        className,
      )}
      {...props}
    >
      <span className="text-[17px] sm:text-lg font-normal tracking-[-0.012em] leading-snug">
        {children}
      </span>
      <Plus
        aria-hidden
        className="mt-1 size-5 shrink-0 text-[var(--color-fg-muted)] transition-transform duration-200 ease-out group-data-[state=open]:rotate-45 group-data-[state=open]:text-[var(--color-brand-hi)]"
      />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = "AccordionTrigger";

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-[var(--color-fg-muted)] data-[state=closed]:animate-[acc-up_180ms_cubic-bezier(0.22,1,0.36,1)] data-[state=open]:animate-[acc-down_220ms_cubic-bezier(0.22,1,0.36,1)]"
    {...props}
  >
    <div className={cn("max-w-[68ch] pb-7 pr-10 text-[15.5px] leading-[1.65]", className)}>
      {children}
    </div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
