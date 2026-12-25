/**
 * Visibility switches for individual service offerings.
 *
 * Set a flag back to `true` to bring that service back everywhere at once:
 * its block on /services, its card on the homepage, its footer link, and its
 * entry in the LocalBusiness structured data.
 *
 * Hidden September 2026 while the spa operates from the temporary
 * Bellewood Place location.
 */

export const showBodyTreatments = false;
export const showSpaPackages = false;

/**
 * Massage pricing, shown on /services and published in the LocalBusiness
 * structured data. Edit the numbers here and both update together.
 */
export const massagePricing = [
  { label: '90 minutes', minutes: 90, price: 175 },
  { label: '75 minutes', minutes: 75, price: 140 },
  { label: '1 hour', minutes: 60, price: 115 },
  { label: '45 minutes', minutes: 45, price: 90 },
];

/** Hot stones, added to any massage session. */
export const hotStoneAddOn = 20;

/** Medical massage, standard (insurance-billed) prices. Works out to $190 an hour. */
export const medicalPricing = [
  { label: '1 hour', minutes: 60, price: 190 },
  { label: '45 minutes', minutes: 45, price: 142.5 },
  { label: '30 minutes', minutes: 30, price: 95 },
];

/** Discounted 1 hour medical massage for patients who pay at the time of service. */
export const medicalTimeOfService = 115;

/**
 * Facial prices. The European Facial price and length are also typed into the
 * "Featured Treatment" box in src/pages/services.astro, so change both.
 */
export const facialPricing = [
  { name: 'European Facial', length: '1 hr 25 min', minutes: 85, price: 180 },
  { name: 'Signature Facial', length: '1 hour', minutes: 60, price: 145 },
  { name: 'Comfort Facial', length: '45 minutes', minutes: 45, price: 105 },
  { name: 'Classic Facial', length: '30 minutes', minutes: 30, price: 85 },
];

/** Other facials, hidden December 2026. Set to true to list them on /services again. */
export const showOtherFacials = false;
export const otherFacials = ['Anti-Aging', 'Brightening Facial', 'Sensitive Skin', 'Deep Cleansing', 'Hydration Treatment'];

/** 190 -> "$190", 142.5 -> "$142.50" */
export const usd = (n: number) => '$' + (Number.isInteger(n) ? String(n) : n.toFixed(2));
