import { useEffect } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Check,
  ChevronRight,
  Clock,
  Cloud,
  Code2,
  Database,
  FileText,
  Globe,
  Headphones,
  Layers,
  Mail,
  MessageSquare,
  Monitor,
  PenTool,
  Phone,
  Rocket,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  TrendingUp,
  User,
  Users,
  Wand2,
} from "lucide-react";

const ICON_MAP = {
  "fa-rocket": Rocket,
  "fa-gears": Settings,
  "fa-wand-magic-sparkles": Wand2,
  "fa-sparkles": Sparkles,
  "fa-chart-line": TrendingUp,
  "fa-code": Code2,
  "fa-shield-halved": ShieldCheck,
  "fa-shield-check": ShieldCheck,
  "fa-shield-plus": ShieldCheck,
  "fa-check": Check,
  "fa-cloud": Cloud,
  "fa-database": Database,
  "fa-mobile-screen-button": Smartphone,
  "fa-globe": Globe,
  "fa-brain": Brain,
  "fa-headset": Headphones,
  "fa-file-lines": FileText,
  "fa-desktop": Monitor,
  "fa-cart-shopping": ShoppingCart,
  "fa-layer-group": Layers,
  "fa-arrow-right": ArrowRight,
  "fa-arrow-left": ArrowLeft,
  "fa-chevron-right": ChevronRight,
  "fa-envelope": Mail,
  "fa-phone": Phone,
  "fa-user": User,
  "fa-users": Users,
  "fa-clock": Clock,
  "fa-magnifying-glass": Search,
  "fa-pen-ruler": PenTool,
  "fa-message-dots": MessageSquare,
};

/**
 * Replaces mapped FontAwesome <i> elements with crisp Lucide SVG icons
 * while preserving the element's classes and layout.
 */
export default function LucideIconEnhancer() {
  useEffect(() => {
    const icons = Array.from(document.querySelectorAll("i[class*='fa-']"));
    for (const el of icons) {
      if (el.dataset.lucideReplaced) continue;
      const cls = Array.from(el.classList).find((c) => ICON_MAP[c]);
      if (!cls) continue;

      const Icon = ICON_MAP[cls];
      el.dataset.lucideReplaced = "true";
      el.innerHTML = renderToStaticMarkup(
        <Icon size="1em" strokeWidth={1.85} aria-hidden="true" style={{ display: "block" }} />,
      );
      // Remove FontAwesome pseudo-element glyph by clearing fa-* classes while keeping layout
      el.classList.remove("fa-solid", "fa-regular", "fa-light", "fa-thin", "fa-duotone", cls);
    }
  }, []);

  return null;
}
