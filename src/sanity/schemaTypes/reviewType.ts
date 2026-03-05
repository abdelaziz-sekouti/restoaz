import { defineField, defineType } from 'sanity'

export const reviewType = defineType({
    name: 'review',
    title: 'Customer Review',
    type: 'document',
    fields: [
        defineField({
            name: 'author',
            title: 'Author Name',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'rating',
            title: 'Rating (1-5)',
            type: 'number',
            validation: (Rule) => Rule.required().min(1).max(5),
        }),
        defineField({
            name: 'text',
            title: 'Review Text',
            type: 'text',
            validation: (Rule) => Rule.required(),
        }),
    ],
})
