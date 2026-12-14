import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export default function Select({
  id,
  value,
  options,
  onChange,
  disabled = false,
  className = "",
  "aria-label": ariaLabel,
}: {
  id?: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
}) {
  const [open, setOpen] = useState(false);
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null,
  );
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const selected = options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const dialog = triggerRef.current?.closest("dialog");
    setPortalContainer(dialog instanceof HTMLElement ? dialog : null);
    const frame = requestAnimationFrame(() => {
      const active = listRef.current?.querySelector<HTMLElement>(
        '[aria-selected="true"]',
      );
      active?.scrollIntoView({ block: "nearest" });
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  const moveSelection = (delta: number) => {
    const enabled = options.filter((item) => !item.disabled);
    if (!enabled.length) return;
    const currentIndex = enabled.findIndex((item) => item.value === value);
    const nextIndex =
      currentIndex < 0
        ? 0
        : (currentIndex + delta + enabled.length) % enabled.length;
    onChange(enabled[nextIndex].value);
  };

  return (
    <PopoverPrimitive.Root
      open={disabled ? false : open}
      onOpenChange={(next) => {
        if (!disabled) setOpen(next);
      }}
    >
      <PopoverPrimitive.Trigger asChild>
        <button
          ref={triggerRef}
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-haspopup="listbox"
          aria-label={ariaLabel}
          disabled={disabled}
          className={`custom-select-trigger${className ? ` ${className}` : ""}`}
          onKeyDown={(event) => {
            if (disabled) return;
            if (event.key === "ArrowDown") {
              event.preventDefault();
              if (!open) setOpen(true);
              else moveSelection(1);
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              if (!open) setOpen(true);
              else moveSelection(-1);
            }
          }}
        >
          <span className="custom-select-label">{selected?.label ?? ""}</span>
          <ChevronDown
            size={14}
            className="custom-select-chevron"
            aria-hidden="true"
          />
        </button>
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal container={portalContainer ?? undefined}>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={6}
          collisionPadding={10}
          className="custom-select-menu"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            triggerRef.current?.focus();
          }}
        >
          <div
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel}
            className="custom-select-list"
          >
            {options.map((option) => {
              const isSelected = option.value === value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  disabled={option.disabled}
                  className={`custom-select-option${isSelected ? " is-selected" : ""}`}
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                >
                  <span className="custom-select-option-label">
                    {option.label}
                  </span>
                  {isSelected && (
                    <Check
                      size={14}
                      className="custom-select-check"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
