import { organisations } from './mockOpportunities.js'

export const mockOrganisations = organisations.map((organisation) => ({
  ...organisation,
  officialEmail: `careers@${organisation.name.toLowerCase().replaceAll(' ', '')}.com`,
  description: `A technology organisation providing digital products and career opportunities in Nigeria.`,
}))
