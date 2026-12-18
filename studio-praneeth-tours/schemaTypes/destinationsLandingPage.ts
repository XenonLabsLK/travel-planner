import {defineArrayMember, defineField, defineType} from 'sanity'

const heroImageField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'image',
    group: 'hero',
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
  groups: [
    {name: 'hero', title: 'Hero'},
    {name: 'featured', title: 'Featured Destinations'},
    {name: 'faq', title: 'FAQs'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'heroBackgroundImage',
      title: 'Hero Background Image',
      type: 'image',
      group: 'hero',
      description: 'Optional wide image displayed behind the destinations hero.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          validation: (rule) => rule.required().min(8).max(125),
        }),
      ],
    }),
    heroImageField('heroImage', 'Main Hero Image'),
    heroImageField('secondaryHeroImage', 'Secondary Hero Image'),
    defineField({
      name: 'destinations',
      title: 'Destination Grid Order',
      type: 'array',
      group: 'featured',
      description:
        'Destinations shown on the destinations page, in order. Drag to reorder.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'destination'}]})],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'faqs',
      title: 'Destination FAQs',
      type: 'array',
      group: 'faq',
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
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      group: 'seo',
      description: 'Used for search result and social sharing metadata.',
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: 'title',
          title: 'SEO Title',
          type: 'string',
          validation: (rule) => rule.required().max(65),
        }),
        defineField({
          name: 'description',
          title: 'Meta Description',
          type: 'text',
          rows: 3,
          validation: (rule) => rule.required().max(165),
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
