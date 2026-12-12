import {defineArrayMember, defineField, defineType} from 'sanity'

const heroImageField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'image',
    options: {hotspot: true},
    fields: [
      defineField({
        name: 'alt',
        title: 'Alternative Text',
        type: 'string',
        validation: (rule) => rule.required().min(8).max(125),
      }),
    ],
    validation: (rule) => rule.required(),
  })

export const destinationsLandingPageType = defineType({
  name: 'destinationsLandingPage',
  title: 'Destinations Landing Page',
  type: 'document',
  fields: [
    heroImageField('heroImage', 'Main Hero Image'),
    heroImageField('secondaryHeroImage', 'Secondary Hero Image'),
    defineField({
      name: 'heroCaption',
      title: 'Hero Image Caption',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'faqs',
      title: 'Destination FAQs',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'question',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'answer',
              type: 'text',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {select: {title: 'question'}},
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Destinations Landing Page', subtitle: 'Singleton content document'}
    },
  },
})
