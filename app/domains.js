// Every web address of the four landing pages: main subdomain -> its aliases.
// Visitors on an alias are sent to the main subdomain, keeping the path and the
// Google Ads click ID. The backend only accepts forms from the main subdomains.
// This file is the same in all four projects.
const ROOT_DOMAIN = 'authenticdieselservice.com'

const ALIASES = {
  dieselrepair: ['pensacoladiesel', 'dieselmechanic', 'repair'],
  dieseltrucks: ['dieseltruckrepair', 'pickuprepair', 'dieselpickups'],
  fuelandturbo: ['injectors', 'dieselinjectors', 'turborepair'],
  fleet: ['semitruckrepair', 'heavyduty', 'fleetrepair'],
  thanks: ['thankyou'],
}

const REDIRECTS = Object.fromEntries(
  Object.entries(ALIASES).flatMap(([main, aliases]) =>
    aliases.map((alias) => [`${alias}.${ROOT_DOMAIN}`, `${main}.${ROOT_DOMAIN}`]),
  ),
)

// Runs in <head>, before anything else: a static export has no server redirects.
export const ALIAS_REDIRECT_SCRIPT = `(function(){var to=${JSON.stringify(REDIRECTS)}[location.hostname];if(to)location.replace('https://'+to+location.pathname+location.search+location.hash)})()`
