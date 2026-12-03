"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({
  className,
  classNames,
  modifiersClassNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("relative p-3", className)}
      classNames={{
        months: "flex flex-col space-y-4",
        month: "w-full space-y-3",
        month_caption: "relative flex h-10 items-center justify-center",
        caption_label: "text-sm font-semibold tracking-tight",
        nav: "pointer-events-none absolute inset-x-3 top-5 flex items-center justify-between",
        button_previous: cn(
          buttonVariants({ variant: "outline" }),
          "pointer-events-auto grid size-10 place-items-center rounded-full bg-card p-0 text-foreground shadow-sm hover:bg-secondary hover:text-secondary-foreground"
        ),
        button_next: cn(
          buttonVariants({ variant: "outline" }),
          "pointer-events-auto grid size-10 place-items-center rounded-full bg-card p-0 text-foreground shadow-sm hover:bg-secondary hover:text-secondary-foreground"
        ),
        month_grid: "w-full border-collapse",
        weekdays: "flex w-full",
        weekday:
          "flex-1 rounded-md text-center font-medium text-[0.8rem] text-muted-foreground",
        weeks: "[&>tr]:mt-1.5 [&>tr]:flex [&>tr]:w-full",
        week: "mt-1.5 flex w-full",
        day: "relative flex h-11 flex-1 items-center justify-center p-0 text-center text-sm focus-within:relative focus-within:z-20",
        day_button: cn(
          buttonVariants({ variant: "ghost" }),
          "size-10 rounded-full p-0 font-normal transition-colors hover:bg-secondary hover:text-secondary-foreground aria-selected:opacity-100"
        ),
        selected:
          "[&>button]:bg-primary [&>button]:font-semibold [&>button]:text-primary-foreground [&>button]:shadow-md [&>button]:shadow-primary/30 [&>button]:hover:bg-primary [&>button]:hover:text-primary-foreground [&>button]:focus:bg-primary [&>button]:focus:text-primary-foreground",
        today:
          "[&:not([data-selected])>button]:bg-accent/15 [&:not([data-selected])>button]:font-bold [&:not([data-selected])>button]:ring-1 [&:not([data-selected])>button]:ring-inset [&:not([data-selected])>button]:ring-accent/50",
        outside: "text-muted-foreground opacity-40",
        disabled: "text-muted-foreground opacity-50",
        hidden: "invisible",
        ...classNames,
      }}
      modifiersClassNames={{
        // Days carrying a custom `hasTask` modifier (passed by the schedule
        // page) get a small dot under the number, in the button's own text
        // colour so it stays visible on the selected day's filled circle.
        hasTask:
          "[&>button]:relative [&>button]:after:absolute [&>button]:after:bottom-[3px] [&>button]:after:left-1/2 [&>button]:after:size-1 [&>button]:after:-translate-x-1/2 [&>button]:after:rounded-full [&>button]:after:bg-current [&>button]:after:content-['']",
        ...modifiersClassNames,
      }}
      components={{
        Chevron: ({ className, orientation, ...props }) =>
          orientation === "left" ? (
            <ChevronLeft className={cn("size-4", className)} {...props} />
          ) : (
            <ChevronRight className={cn("size-4", className)} {...props} />
          ),
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
