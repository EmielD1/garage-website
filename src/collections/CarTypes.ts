import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// A type of car, such as petrol or electric. A service can be for several car types.
export const CarTypes: CollectionConfig = {
  slug: 'car-types',
  labels: { singular: 'Car type', plural: 'Car types' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'description', type: 'textarea' },
        { name: 'services', type: 'join', collection: 'clinics', on: 'carTypes' },
  ],
}