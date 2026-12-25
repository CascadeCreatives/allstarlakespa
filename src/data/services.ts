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
  { label: '75 minutes', minutes: 75, price: 140 },
  { label: '1 hour', minutes: 60, price: 115 },
  { label: '45 minutes', minutes: 45, price: 90 },
  { label: '30 minutes', minutes: 30, price: 58 },
];

/**
 * Medical massage, 1 hour. `timeOfService` is the discounted price for
 * patients who pay at the time of service.
 */
export const medicalPricing = { minutes: 60, standard: 190, timeOfService: 115 };
