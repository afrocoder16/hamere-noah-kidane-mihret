/** Today in Sioux Falls as YYYY-MM-DD, the way a date box wants it. */
export const todayIn = (timeZone = 'America/Chicago') =>
  new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
