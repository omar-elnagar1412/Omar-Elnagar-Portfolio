import type { Experience } from "@/types";
import { useTranslations } from "next-intl";
export function Experiences(): Experience[] {
  const t = useTranslations();

  return [
  {
    id: "travolic-frontend",
    role: t('ZW-brn2rcy_uFyDGcHvXZ'),
    company: t('pceOpTj7nBSBQzC8Gy6gO'),
    companyUrl: "https://travolic.com",
    startDate: "2024",
    endDate: "2026",
    location: t('QhftRO6xMnE7IOTDRHZcq'),
    type: t('8h6JX6Rxce-rLeSPEXDC_'),
    description:
     t('S4KIvuxQvFqWd824z95jL'),
    responsibilities: [
     t('1dAwnCC_pAt--TYI_4QX2'),
      t('ElKBaYANl3mgG35Nm5SSX'),
      t('vEGVz1TwmlRWXMboABn1-'),
      t('pu5pUGNCgzyp8OcCNhdCe'),
      t('tmH88WKbRiySUB7Toe4vg'),
      t('zNmKGvhW9oO7bw4GPh2ez'),
      t('9wbHTqNysedd0iKDGMGX4'),
    ],
    technologies: [
      t('ibW0pI05jygpWw2OmurTW'),
      t('z7M49pJxUMPn_ZU2POvSV'),
      t('0CoKquL1GiMGMvSkFPQzx'),
      t('rShkYuCHkC8tmlzXsWbCX'),
      t('k5fQKNXVMk2lRHkwUuy9d'),
     t('iLfjI_IPpfAxlsd-EZeO-'),
    ],
  },
]};
