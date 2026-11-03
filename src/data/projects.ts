import type { Project } from "@/types";
import { useTranslations } from "next-intl";

export function useProjects(): Project[] {
  const t = useTranslations();

  return [
  {
    id: "travolic",
    slug: "travolic",
    title: t('GJKcPv61K8Te_0VjP-ZnR'),
    shortDescription:
      t('xUIqI8JGX-8Lgbcgw4f2X'),
    description:
      t('166JbR8CoET6QD6m1u9I8'),
    technologies: [
      t('ibW0pI05jygpWw2OmurTW'),
      t('z7M49pJxUMPn_ZU2POvSV'),
      t('0CoKquL1GiMGMvSkFPQzx'),
      t('rShkYuCHkC8tmlzXsWbCX'),
      t('k5fQKNXVMk2lRHkwUuy9d'),
     t('iLfjI_IPpfAxlsd-EZeO-'),
    ],
    features: [
     t('sZIRUx2cWzSB3OEYB47ly'),
      t('M5ktFAzyR6WXlzoNT1zI2'),
      t('4AAgRso0Iuf2yIOOhXilq'),
      t('mqsZRSjBZCGbYjAmOmXVk'),
      t('1MJPY6ffIDqCfEG7-HTOb'),
    ],
    challenges: [
      t('41SFGJqIG-gKeaBWUwOA0'),
     t('LIsQUM_kkKUUnDz9jw2H3'),
      t('wrzq0zVlWWgr0GvjskFDn'),
    ],
    solutions: [
      t('-YPFgfScrrc_tzL4nFZ6U'),
      t('mZ8buH_lwW1zGPivzx371'),
      t('3AHa88n6ZwsUXhQ2OvBbT'),
    ],
    liveUrl: "https://travolic.com",
    featured: true,
    accentColor: "#06b6d4",
  },
  {
    id: "project-2",
    slug: "devlinks",
    title: t('AViysKme0dP2rg5cTGI2r'),
    shortDescription:
      t('0IYMHFcXDpW20ajgq1Mjt'),
    description:
     t('3MCqUxBTa2XGGoaeeVHIZ'),
    technologies: [t('ibW0pI05jygpWw2OmurTW'),  t('0CoKquL1GiMGMvSkFPQzx'), t('rShkYuCHkC8tmlzXsWbCX'), t('iLfjI_IPpfAxlsd-EZeO-')],
    features: [
     t('p-e4O1oJT6FUs9Jp-gy6i'),
      t('hUhccnDPjZIMStG2bgV-M'),
     t('Px2HhA8316HO1eEPPE6qc'),
      t('UzsnbmVVn57Ib9unoJ2Zm'),
    ],
    featured: false,
    accentColor: "#8b5cf6",
  },
  {
    id: "project-3",
    slug: "weatherly",
    title: t('N2F9ee5Lib9psreOIJiWk'),
    shortDescription:
      t('TPmBmsQz16zG7vfH-Fuga'),
    description:
      t('uJDjSIXbhTnZAvZCtJAe0'),
    technologies: [
      t('z7M49pJxUMPn_ZU2POvSV'),
      t('0CoKquL1GiMGMvSkFPQzx'),
      t('rShkYuCHkC8tmlzXsWbCX'),
      t('DOCMh55NQTyMw6b9ZuTfL'),
     t('iLfjI_IPpfAxlsd-EZeO-'),
    ],
    features: [
      t('vkUP6vzwGf39G-y2bILcv'),
      t('RrfoKh81zhIWNsVqbu5VC'),
      t('DO0uxOZzq6iKhu6dUSoT4'),
     t('1otqt10SzfjXQW63Z5daB'),
    ],
    featured: false,
    accentColor: "#06b6d4",
  },
];
}