import {defineArrayMember, defineField, defineType} from 'sanity'

export const testimonials = defineType({
  name: 'testimonials',
  title: 'Customer Reviews',
  type: 'document',
  fields: [
    defineField({
      name: 'reviews',
      title: 'Reviews',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'quote',
              title: 'Exact review excerpt',
              type: 'text',
              rows: 4,
              validation: (rule) => rule.required().max(500),
            }),
            defineField({
              name: 'reviewerName',
              title: 'Reviewer name as shown publicly',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'source',
              title: 'Review platform',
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
              name: 'stars',
              title: 'Stars given',
              type: 'number',
              validation: (rule) => rule.required().integer().min(1).max(5),
            }),
            defineField({
              name: 'sourceUrl',
              title: 'Link to the original review',
              type: 'url',
            }),
            defineField({
    name: 'showOnHomePage',
    title: 'Show on Home Page (Shared Memories)',
    type: 'boolean',
    initialValue: false,
    description: 'Select up to 6 reviews to feature in the Home Page Shared Memories section.',
  }),
  defineField({
    name: 'tourTag',
    title: 'Tour / Experience Tag',
    type: 'string',
    description: 'Optional orange label above the quote, e.g. "Minneriya & Backroads"',
  }),
  defineField({
    name: 'tripSubtitle',
    title: 'Trip Type Subtitle',
    type: 'string',
    description: 'Optional muted line below guest name, e.g. "Private Jeep and rock tour"',
  }),
            defineField({
              name: 'reviewDate',
              title: 'Review date',
              type: 'date',
              description: 'Used to show the month and year of the review, when known.',
            }),
            defineField({
              name: 'experienceDate',
              title: 'Date of experience',
              type: 'date',
              description: 'Optional; shown as “Visited month year” when provided.',
            }),
            defineField({
              name: 'platformVerified',
              title: 'Show platform verified badge',
              type: 'boolean',
              initialValue: false,
              description:
                'Enable only when the platform itself identifies this review as verified.',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'permissionConfirmed',
              title: 'Permission to republish this excerpt is confirmed',
              type: 'boolean',
              initialValue: false,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'showOnWebsite',
              title: 'Show this review on the website',
              type: 'boolean',
              initialValue: false,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              title: 'reviewerName',
              subtitle: 'source',
            },
            prepare({title, subtitle}) {
              return {
                title: title || 'New review',
                subtitle: subtitle || 'Complete review details',
              }
            },
          },
        }),
      ],
      validation: (rule) =>
        rule
          .custom((reviews) => {
            if (!Array.isArray(reviews)) return true

            const websiteSelectionCount = reviews.filter(
              (review) =>
                typeof review === 'object' &&
                review !== null &&
                'showOnWebsite' in review &&
                review.showOnWebsite === true,
            ).length

            if (websiteSelectionCount > 3) {
              return 'Choose no more than three reviews to show on the website.'
            }

            const homePageSelectionCount = reviews.filter(
              (review) =>
                typeof review === 'object' &&
                review !== null &&
                'showOnHomePage' in review &&
                review.showOnHomePage === true,
            ).length

            return (
              homePageSelectionCount <= 6 ||
              'Choose no more than six reviews to show on the Home Page.'
            )
          }),
      description:
        'Add any number of genuine reviews and select up to three for the website and up to three for the Home Page. Only exact excerpts with permission confirmed appear publicly.',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Customer Reviews'}
    },
  },
})
