import type { StructureResolver } from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
    S.list()
        .title('Restaurant Content')
        .items([
            S.documentTypeListItem('menuItem').title('Menu Items'),
            S.documentTypeListItem('review').title('Customer Reviews'),
            ...S.documentTypeListItems().filter(
                (item) => item.getId() && !['menuItem', 'review'].includes(item.getId()!)
            ),
        ])
