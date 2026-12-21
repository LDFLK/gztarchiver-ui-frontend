import React from "react";
import { Construction, Info, AlertTriangle, CheckCircle2 } from "lucide-react";

const VARIANTS = {
  warning: {
    className:
      "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-400/20 dark:text-yellow-300 dark:border-yellow-400/30",
    icon: AlertTriangle,
  },
  info: {
    className:
      "bg-cyan-50 text-cyan-700 border-cyan-100 dark:bg-cyan-400/20 dark:text-cyan-300 dark:border-cyan-400/30",
    icon: Info,
  },
  success: {
    className:
      "bg-green-50 text-green-700 border-green-100 dark:bg-green-400/20 dark:text-green-300 dark:border-green-400/30",
    icon: CheckCircle2,
  },
  construction: {
    className:
      "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-400/20 dark:text-yellow-300 dark:border-yellow-400/30",
    icon: Construction,
  },
};

/**
 * Reusable full-width banner.
 *
 * Usage:
 *   <Banner message="Under construction" />
 *   <Banner variant="info" message="New data added" />
 *   <Banner message="Custom text" icon={null} />      // no icon
 */
const Banner = ({
  message,
  variant = "construction",
  icon,
  className = "",
  children,
}) => {
  const config = VARIANTS[variant] ?? VARIANTS.construction;
  const Icon = icon === null ? null : icon ?? config.icon;

  return (
    <div
      role="status"
      className={`w-full h-9 border-b animate-in slide-in-from-top fade-in duration-600 motion-reduce:animate-none flex items-center justify-center gap-2 px-4 text-sm sm:text-base font-medium text-center ${config.className} ${className}`}
    >
      {Icon && <Icon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />}
      <span className="truncate">{children ?? message}</span>
    </div>
  );
};

export default Banner;
