import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Contrast,
  Menu,
  Monitor,
  Moon,
  Sun,
  X,
} from "lucide-react";

/** The few interface icons the site uses, at one weight. */
const props = { size: 18, strokeWidth: 1.75, "aria-hidden": true } as const;

export const Arrow = () => <ArrowRight {...props} />;
export const ArrowOut = () => <ArrowUpRight {...props} />;
export const Chevron = ({ className }: { className?: string }) => (
  <ChevronDown {...props} size={16} className={className} />
);
export const MenuIcon = () => <Menu {...props} size={24} />;
export const CloseIcon = () => <X {...props} size={24} />;
export const SystemIcon = () => <Monitor {...props} />;
export const LightIcon = () => <Sun {...props} />;
export const DarkIcon = () => <Moon {...props} />;
export const BlackIcon = () => <Contrast {...props} />;
