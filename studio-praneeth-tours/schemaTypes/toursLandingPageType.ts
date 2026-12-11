import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const toursLandingPageType = defineType({
  name: 'toursLandingPage',
  title: 'Tours Landing Page',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'approval', title: 'Publication'},
    {name: 'header', title: 'Header'},
    {name: 'hero', title: 'Hero'},
    {name: 'inquiry', title: 'Inquiry Bar'},
    {name: 'featured', title: 'Featured Tours'},
    {name: 'trust', title: 'Trust Section'},
    {name: 'footer', title: 'Footer'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'featuredImage',
      title: 'Featured Image',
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
    }),
    defineField({
      name: 'featuredTour',
      title: 'Featured Itinerary',
      type: 'reference',
      group: 'featured',
      to: [{type: 'tour'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tours',
      title: 'Tour Grid Order',
      type: 'array',
      group: 'featured',
      of: [defineArrayMember({type: 'reference', to: [{type: 'tour'}]})],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'reviewRating',
      type: 'object',
      group: 'trust',
      fields: [
        defineField({
          name: 'source',
          type: 'string',
          options: {
            list: [
              {title: 'Google', value: 'Google'},
              {title: 'Tripadvisor', value: 'Tripadvisor'},
            ],
            layout: 'radio',
          },
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'value',
          type: 'number',
          validation: (rule) => rule.required().min(1).max(5),
        }),
        defineField({
          name: 'count',
          type: 'number',
          validation: (rule) => rule.required().positive(),
        }),
        defineField({name: 'sourceUrl', type: 'url', validation: (rule) => rule.required()}),
        defineField({name: 'asOf', type: 'date', validation: (rule) => rule.required()}),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Tours Landing Page', subtitle: 'Singleton content document'}
    },
  },
})
