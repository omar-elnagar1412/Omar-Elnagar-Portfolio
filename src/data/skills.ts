import type { SkillCategory } from "@/types";
import { useTranslations } from "next-intl";

export function useSkills(): SkillCategory[] {
  const t = useTranslations();

  return [
  {
    category:t('ZnL-SMYYKEEjebfv_R77c'),
    items: [
      { name: t('0zUsDO46W7XK-UST1oVz6') },
      { name: t('vbSxp8Y4VgF6i78KYt-Ni') },
      { name: t('fA7abJMJ6NLvGraxSwl-H') },
      { name: t('fZh6SY3iXzqRSA9sQmwIG') },
      { name: t('gicanGjHeg5AUyjJbfY-u') },
    ],
  },
  {
    category: t('zwZ7fqnhbbTMUtcnpCFXV'),
    items: [
      { name: t('iiBZnorGDc0_acNOHZGd7') },
      { name: t('ttyAiPkS1s6-7z_G9LgDk') },
      { name: t('8Oqdf7NFwcriYDIOH09Bz') },
      { name: t('Y-rMRsc9oTv7xhHFaeyLF') },
      { name: t('HZ6pkex11ZWOGBDQ1mW2n') },
    ],
  },
  {
    category: t('XLAQJ1uD9qN_6-vQvkPeA'),
    items: [
      { name: t('E3zi2BDlBj9V3FWEPtQd8') },
      { name: t('SRR18JYy47xtRgtDo-PlO') },
      { name: t('wtU4vZh8PqGGdFmEdaxZh') },
      { name: t('uVV03fQaX4ouZFXwyR7L2') },
    ],
  },
  {
    category: t('MtlLtjUwmujFEA5sUeLjz'),
    items: [
      { name: t('pVCqNMAtYS0SCXwNIYWIL') },
      { name: t('hyesmbSwy05V2Xx44YS-X') },
      { name: t('7nTIisfWiFSngFWOdDilw') },
      { name: t('1q6z82CVUBxKTdEtz8-vV') },
      { name: t('tn3gZ_f-gWaOhYAX5kKVm') },
    ],
  },
  {
    category: t('WC94V8tCkRuK_k80Wjsfm'),
    items: [
      { name: t('7XDLPho8zG05vrjuyopOF') },
      { name: t('gP6do4qD_VMCiE4z4U5ZV') },
      { name: t('fqGg8QDIFjBLYyl9d4L0w') },
      { name: t('4uh_QFnbToiZHMIIeO9YO') },
      { name: t('sgiWncjelOmrNwHr-pRsA') },
    ],
  },
  {
    category: t('IUivQjWtSVv9UsXKnCF4G'),
    items: [
      { name: t('y6KewuAeQBKll7nr8SOGD') },
      { name: t('894j4uvSISVr0abS_SkLM') },
      { name: t('Yo88RSaX4GHHHhiUqU7TU') },
    ],
  },
]};
