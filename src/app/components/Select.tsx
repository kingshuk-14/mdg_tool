import { SelectHTMLAttributes, forwardRef, ReactNode } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: ReactNode;
  error?: string;
  options: { value: string; label: string }[];
  inline?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className = "", inline = false, ...props }, ref) => {
    const selectElement = (
      <select
        ref={ref}
        className={`w-full border border-border rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary transition-all cursor-pointer font-medium ${error ? "border-red-500" : ""
          } ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );

    if (inline) {
      return selectElement;
    }

    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm text-foreground">
            {label}
          </label>
        )}
        {selectElement}
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    );
  }
);

Select.displayName = "Select";
