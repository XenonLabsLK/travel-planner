import {defineArrayMember, defineField, defineType} from 'sanity'

export const testimonials = defineType({
  name: 'testimonials',
  title: 'Customer Reviews',
  type: 'document',
  fields: [
    defineField({
      name: 'reviews',
      title: 'Reviews (up to 3)',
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
          .max(6)
          .custom((reviews) => {
            if (!Array.isArray(reviews)) return true
            return (
              reviews.filter(
                (review) =>
                  typeof review === 'object' &&
                  review !== null &&
                  'showOnWebsite' in review &&
                  review.showOnWebsite === true,
              ).length <= 3 ||
              'Choose no more than three reviews to show on the website.'
            )
          }),
      description:
        'Manage up to six genuine reviews and select up to three to display. Only exact excerpts with permission confirmed appear publicly. Links can be added later.',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Customer Reviews'}
    },
  },
})
