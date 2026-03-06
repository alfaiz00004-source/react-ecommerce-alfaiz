import { forwardRef } from "react";

const BASE_STYLES =
  "inline-flex items-center justify-center rounded-lg font-medium transition disabled:opacity-60 disabled:cursor-not-allowed";

const VARIANT_STYLES = {
  primary: "bg-orange-500 text-white hover:bg-orange-600",
  outline: "border border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white",
  light: "bg-white text-orange-600 hover:bg-gray-100",
  ghost: "text-gray-700 hover:bg-gray-100",
};

const SIZE_STYLES = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-3 text-base",
};

function mergeClasses(...classNames) {
  return classNames.filter(Boolean).join(" ");
}

const CommonButton = forwardRef(function CommonButton(
  { children, variant, size, className, ...props },
  ref
) {
  const shouldApplyPreset = Boolean(variant || size);

  const composedClassName = shouldApplyPreset
    ? mergeClasses(
        BASE_STYLES,
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        className
      )
    : className;

  return (
    <button ref={ref} className={composedClassName} {...props}>
      {children}
    </button>
  );
});

export default CommonButton;
