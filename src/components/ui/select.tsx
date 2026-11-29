"use client";

import * as React from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SelectOption = {
  value: string;
  label: string;
};

type SelectProps = {
  id?: string;
  name: string;
  value: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  describedBy?: string;
  className?: string;
};

export function Select({
  id,
  name,
  value,
  onValueChange,
  options,
  placeholder = "Select an option",
  disabled = false,
  invalid = false,
  describedBy,
  className,
}: SelectProps) {
  const generatedId = React.useId();
  const selectId = id ?? generatedId;
  const listboxId = `${selectId}-listbox`;
  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;
  const [open, setOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const optionRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const typeaheadRef = React.useRef("");

  const optionId = (index: number) => `${selectId}-option-${index}`;

  React.useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  React.useEffect(() => {
    if (open) {
      optionRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex, open]);

  const openMenu = () => {
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  };

  const commit = (index: number) => {
    const option = options[index];

    if (!option) {
      return;
    }

    onValueChange(option.value);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const move = (delta: number) => {
    if (!options.length) {
      return;
    }

    setActiveIndex((current) => (current + delta + options.length) % options.length);
  };

  const selectByTypeahead = (key: string) => {
    typeaheadRef.current = `${typeaheadRef.current}${key}`.slice(0, 40);

    const matchIndex = options.findIndex((option) =>
      option.label.toLowerCase().startsWith(typeaheadRef.current.toLowerCase()),
    );

    if (matchIndex >= 0) {
      setActiveIndex(matchIndex);
    }

    window.setTimeout(() => {
      typeaheadRef.current = "";
    }, 600);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) {
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (open) {
          move(1);
        } else {
          openMenu();
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (open) {
          move(-1);
        } else {
          openMenu();
        }
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (open) {
          commit(activeIndex);
        } else {
          openMenu();
        }
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          setOpen(false);
        }
        break;
      case "Home":
        if (open) {
          event.preventDefault();
          setActiveIndex(0);
        }
        break;
      case "End":
        if (open) {
          event.preventDefault();
          setActiveIndex(options.length - 1);
        }
        break;
      default:
        if (open && event.key.length === 1 && /\S/.test(event.key)) {
          event.preventDefault();
          selectByTypeahead(event.key);
        }
    }
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        id={selectId}
        type="button"
        role="combobox"
        aria-controls={listboxId}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-activedescendant={open ? optionId(activeIndex) : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        disabled={disabled}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={cn(
          "flex min-h-11 w-full items-center justify-between gap-3 rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-primary transition-colors hover:border-border-strong focus:border-accent focus:outline-none",
          invalid && "border-destructive focus:border-destructive",
          disabled && "cursor-not-allowed opacity-60",
        )}
      >
        <span className={cn("truncate text-left", !selected && "text-text-muted")}>
          {selected?.label ?? placeholder}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn("h-4 w-4 shrink-0 text-text-muted transition-transform", open && "rotate-180")}
        />
      </button>

      <select
        name={name}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {open ? (
        <div
          id={listboxId}
          role="listbox"
          aria-labelledby={selectId}
          className="absolute top-[calc(100%+0.5rem)] z-50 max-h-60 w-full overflow-auto rounded-md border border-border bg-surface p-1 shadow-xl"
        >
          {options.map((option, index) => (
            <div
              key={option.value}
              id={optionId(index)}
              ref={(node) => {
                optionRefs.current[index] = node;
              }}
              role="option"
              aria-selected={option.value === value}
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => commit(index)}
              className={cn(
                "flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-sm px-3 py-2 text-sm text-text-primary",
                index === activeIndex && "bg-surface-subtle",
                option.value === value && "font-medium text-accent",
              )}
            >
              <span>{option.label}</span>
              {option.value === value ? <Check aria-hidden="true" className="h-4 w-4 shrink-0" /> : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
