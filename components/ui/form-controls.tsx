import * as React from "react";

import { cn } from "@/lib/utils";

/*
 * Form controls are native elements styled with the design tokens. They work
 * without JavaScript, submit with plain forms and server actions, and behave
 * the way assistive technology and older phones expect.
 */

const control =
  "w-full rounded-bp border-2 border-input-border bg-surface px-3.5 text-base text-ink placeholder:text-muted aria-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-60";

function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return <input type={type} data-slot="input" className={cn(control, "min-h-12", className)} {...props} />;
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cn(control, "min-h-32 py-3", className)} {...props} />;
}

function NativeSelect({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select data-slot="select" className={cn(control, "min-h-12 appearance-none pr-10", className)} {...props}>
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-muted"
      >
        <path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    </div>
  );
}

/** A £ (or other) prefix shown inside the field. */
function InputWithPrefix({ prefix, className, ...props }: React.ComponentProps<"input"> & { prefix: string }) {
  return (
    <div className="relative">
      <span aria-hidden="true" className="absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">
        {prefix}
      </span>
      <Input className={cn("pl-8 tabular-nums", className)} {...props} />
    </div>
  );
}

function Checkbox({ className, ...props }: Omit<React.ComponentProps<"input">, "type">) {
  return (
    <input
      type="checkbox"
      data-slot="checkbox"
      className={cn("mt-0.5 size-6 shrink-0 cursor-pointer accent-primary", className)}
      {...props}
    />
  );
}

function Radio({ className, ...props }: Omit<React.ComponentProps<"input">, "type">) {
  return (
    <input
      type="radio"
      data-slot="radio"
      className={cn("mt-0.5 size-6 shrink-0 cursor-pointer accent-primary", className)}
      {...props}
    />
  );
}

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label data-slot="label" className={cn("block font-semibold text-ink", className)} {...props} />;
}

function FieldHint({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="field-hint" className={cn("text-[0.9375rem] text-muted", className)} {...props} />;
}

function FieldError({ className, children, ...props }: React.ComponentProps<"p">) {
  if (!children) return null;
  return (
    <p data-slot="field-error" className={cn("flex gap-1.5 font-semibold text-danger", className)} {...props}>
      <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 size-4 shrink-0">
        <circle cx="10" cy="10" r="9" fill="currentColor" />
        <path d="M10 5v6M10 13.5v1.5" stroke="white" strokeWidth="2" />
      </svg>
      <span>
        <span className="sr-only">Error: </span>
        {children}
      </span>
    </p>
  );
}

function Field({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="field" className={cn("grid gap-2", className)} {...props} />;
}

export { Input, Textarea, NativeSelect, InputWithPrefix, Checkbox, Radio, Label, Field, FieldHint, FieldError };
