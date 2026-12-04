// Keep earlier cohorts on their original questionnaire.
export const SETUP_FOURTH_FORM_URL = 'https://tally.so/r/J11jDo';
export const SETUP_FOURTH_FORM_EMBED = 'https://tally.so/embed/J11jDo?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1';
export const SETUP_LEGACY_FORM_EMBED = 'https://tally.so/embed/jaA7NE?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1';
export function setupIntakeForOrder(orderId: string): string {
  return orderId.includes('_cohort4_') ? SETUP_FOURTH_FORM_EMBED : SETUP_LEGACY_FORM_EMBED;
}
