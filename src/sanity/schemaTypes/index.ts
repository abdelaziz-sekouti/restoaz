import { type SchemaTypeDefinition } from 'sanity'

import { menuItemType } from './menuItemType'
import { reviewType } from './reviewType'

export const schema: { types: SchemaTypeDefinition[] } = {
    types: [menuItemType, reviewType],
}
