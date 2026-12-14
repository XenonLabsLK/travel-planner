import {TagIcon} from '@sanity/icons/Tag'
import {defineArrayMember, defineField, defineType} from 'sanity'

const TOUR_INTEREST_CATEGORIES = [
  {title: 'Cultural Heritage', value: 'Cultural Heritage'},
  {title: 'Hill Country & Coast', value: 'Hill Country & Coast'},
  {title: 'Scenic Experiences', value: 'Scenic Experiences'},
  {title: 'Wildlife & Safari', value: 'Wildlife & Safari'},
]

const imageAltField = defineField({
  name: 'alt',
  title: 'Alternative Text',
  type: 'string',
  validation: (rule) => rule.required().min(8).max(125),
})

const imageMember = defineArrayMember({
  type: 'image',
  options: {hotspot: true},
  fields: [imageAltField],
})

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

export const tourType = defineType({
  name: 'tour',
  title: 'Tours',
  type: 'document',
  icon: TagIcon,
  groups: [
    {name: 'listing', title: 'Listing'},
    {name: 'media', title: 'Images'},
    {name: 'details', title: 'Tour Details'},
    {name: 'trust', title: 'Verified Information'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'listing',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'listing',
      options: {source: 'title', maxLength: 60},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      type: 'text',
      group: 'listing',
      rows: 3,
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: 'homeSubtitle',
      title: 'Homepage Subtitle',
      type: 'string',
      group: 'listing',
      description: 'Optional subtitle shown under the tour title in the homepage carousel.',
    }),
    defineField({
      name: 'category',
      type: 'string',
      group: 'listing',
      options: {
        list: [
          {title: 'Day tour', value: 'day'},
          {title: 'Multi-day tour', value: 'multi-day'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'interestCategory',
      title: 'Primary Interest Category',
      type: 'string',
      group: 'listing',
      description: 'Choose one primary filter category for this tour.',
      options: {
        list: TOUR_INTEREST_CATEGORIES,
        layout: 'dropdown',
      },
    }),
    defineField({
      name: 'interestCategories',
      title: 'Additional Interest Categories',
      type: 'array',
      group: 'listing',
      description: 'Select any extra categories so this tour appears under multiple filter buttons.',
      of: [defineArrayMember({type: 'string'})],
      options: {
        list: TOUR_INTEREST_CATEGORIES,
        layout: 'grid',
      },
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'duration',
      type: 'string',
      group: 'listing',
      description: 'Display format, for example: 7 Days · 6 Nights',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'locationLabel',
      type: 'string',
      group: 'listing',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'distinguishingDetail',
      type: 'string',
      group: 'listing',
    }),
    defineField({
      name: 'fromPrice',
      title: 'From price (optional)',
      type: 'number',
      group: 'listing',
      description:
        'Optional — leave blank for price on request. When blank, the site routes visitors to enquiries instead of showing a price.',
      validation: (rule) => rule.positive(),
    }),
    defineField({
      name: 'currency',
      type: 'string',
      group: 'listing',
      initialValue: 'USD',
      options: {
        list: [
          {title: 'US dollar (USD)', value: 'USD'},
          {title: 'Sri Lankan rupee (LKR)', value: 'LKR'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'groupSize',
      type: 'string',
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'pickupRegion',
      type: 'string',
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'image',
      group: 'media',
      options: {hotspot: true},
      fields: [imageAltField],
    }),
    defineField({
      name: 'featuredImageAlt',
      title: 'Featured Image Alt Text',
      type: 'string',
      group: 'media',
      description: 'Store the planned image description until a featured image is uploaded.',
    }),
    defineField({
      name: 'galleryImages',
      title: 'Gallery Images',
      type: 'array',
      group: 'media',
      description: 'Additional tour photos reserved for the future single-tour page gallery.',
      of: [imageMember],
    }),
    defineField({
      name: 'highlights',
      type: 'array',
      group: 'details',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.required().length(4),
    }),
    defineField({
      name: 'destinations',
      title: 'Destinations visited',
      type: 'array',
      group: 'details',
      description: 'Link the places this tour visits. Used for internal linking and SEO.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'destination'}]})],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'included',
      title: 'What’s included',
      type: 'array',
      group: 'details',
      description: 'Inclusions shown on the tour page (e.g. private vehicle, driver, hotel pickup).',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'notIncluded',
      title: 'What’s not included',
      type: 'array',
      group: 'details',
      description: 'Exclusions shown on the tour page (e.g. entrance tickets, meals).',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'itinerary',
      type: 'array',
      group: 'details',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'timeOrDay', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'description', type: 'text', validation: (rule) => rule.required()}),
            defineField({name: 'icon', type: 'string'}),
          ],
          preview: {select: {title: 'title', subtitle: 'timeOrDay'}},
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'faqs',
      type: 'array',
      group: 'details',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'question', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'answer', type: 'text', validation: (rule) => rule.required()}),
          ],
          preview: {select: {title: 'question'}},
        }),
      ],
      validation: (rule) => rule.required().min(3),
    }),
    defineField({
      name: 'relatedTours',
      type: 'array',
      group: 'details',
      of: [defineArrayMember({type: 'reference', to: [{type: 'tour'}]})],
      validation: (rule) => rule.max(3),
    }),
    reviewRatingField('googleReviewRating', 'Google Reviews'),
    reviewRatingField('tripadvisorReviewRating', 'Tripadvisor Reviews'),
    defineField({
      name: 'rating',
      title: 'Legacy Single-Source Rating',
      type: 'object',
      group: 'trust',
      hidden: true,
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
        defineField({name: 'value', type: 'number', validation: (rule) => rule.min(1).max(5)}),
        defineField({name: 'count', type: 'number', validation: (rule) => rule.min(1)}),
        defineField({name: 'sourceUrl', type: 'url'}),
        defineField({name: 'asOf', type: 'date'}),
      ],
      validation: (rule) =>
        rule.custom((value) => {
          if (!value) return true
          return value.value && value.count && value.sourceUrl && value.asOf
            ? true
            : 'Ratings require a value, count, source URL, and verification date.'
        }),
    }),
    defineField({
      name: 'seo',
      type: 'object',
      group: 'seo',
      fields: [
        defineField({name: 'title', type: 'string', validation: (rule) => rule.required().max(80)}),
        defineField({
          name: 'description',
          type: 'text',
          validation: (rule) => rule.required().max(200),
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'locationLabel', media: 'featuredImage'},
  },
})
