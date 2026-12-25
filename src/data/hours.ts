/**
 * Opening hours. Every page and the structured data read from here, so a
 * change only has to be made once. Keep the three formats in step.
 */

/** One line: "Mon–Fri 9am–8pm · Sat 8:30am–5pm" */
export const hoursShort = 'Mon–Fri 9am–8pm · Sat 8:30am–5pm';

/** Listed by day, for the contact page and homepage. */
export const hoursList = [
  { days: 'Monday – Friday', time: '9:00 am – 8:00 pm' },
  { days: 'Saturday', time: '8:30 am – 5:00 pm' },
  { days: 'Sunday', time: 'Closed' },
];

/** For search engines, in 24-hour time. Days not listed are closed. */
export const hoursSchema = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '20:00',
  },
  { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '08:30', closes: '17:00' },
];
