import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineArrayMember, defineField, defineType} from 'sanity'

function reviewRatingField(name: string, title: string) {
  return defineField({
    name,
    title,
    type: 'object',
    group: 'trust',
    fields: [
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
      defineField({
        name: 'sourceUrl',
        type: 'url',
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: 'asOf',
        type: 'date',
        validation: (rule) => rule.required(),
      }),
    ],
  })
}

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
      name: 'featuredTitle',
      title: 'Featured Itinerary Title',
      type: 'string',
      group: 'hero',
    }),
    defineField({
      name: 'featuredSummary',
      title: 'Featured Itinerary Summary',
      type: 'text',
      group: 'hero',
      rows: 3,
    }),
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
    }),
    defineField({
      name: 'tours',
      title: 'Tour Grid Order',
      type: 'array',
      group: 'featured',
      of: [defineArrayMember({type: 'reference', to: [{type: 'tour'}]})],
    }),
    reviewRatingField('googleReviewRating', 'Google Reviews'),
    reviewRatingField('tripadvisorReviewRating', 'Tripadvisor Reviews'),
  ],
  preview: {
    prepare() {
      return {title: 'Tours Landing Page', subtitle: 'Singleton content document'}
    },
  },
})
