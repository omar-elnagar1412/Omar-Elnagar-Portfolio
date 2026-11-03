import type { NavLink } from "@/types";
import { useTranslations } from "next-intl";


export function useNavLinks(): NavLink[] {
const t =useTranslations()
return [
  
  { label: t('hhlagtrWYREB4FYoJD_1F'), href: "#about" },
  { label: t('WLPB7zDB5JQwZedZGVu5I'), href: "#skills" },
  { label:t('3Uk-rpcr002nf1iVNeXBP'), href: "#experience" },
  { label: t('j68RYNzkcLmYszpe6xdGR'), href: "#projects" },
  { label: t('OSW4FxkLkp15FGtQ-N-dY'), href: "#contact" },
];
}