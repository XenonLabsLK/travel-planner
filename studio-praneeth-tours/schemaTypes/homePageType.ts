import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'featuredDestinations',
      title: 'Featured Destinations',
      description:
        'Choose up to three destinations and arrange them in the order they should appear on the home page.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'destination'}],
        }),
      ],
      validation: (rule) =>
        rule.unique().max(3).error('Choose no more than three destinations.'),
    }),
    defineField({
      name: 'guide',
      title: 'Guide Section',
      type: 'object',
      fields: [
        defineField({
          name: 'portrait',
          title: 'Guide Portrait',
          type: 'image',
          options: {hotspot: true},
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'googleReviewCount',
          title: 'Google Review Count',
          type: 'number',
          validation: (rule) => rule.min(0).integer(),
        }),
        defineField({
          name: 'googleLabel',
          title: 'Google Label',
          type: 'string',
          description: 'Defaults to "Excellent on Google Reviews".',
        }),
        defineField({
          name: 'tripadvisorReviewCount',
          title: 'TripAdvisor Review Count',
          type: 'number',
          validation: (rule) => rule.min(0).integer(),
        }),
        defineField({
          name: 'tripadvisorLabel',
          title: 'TripAdvisor Label',
          type: 'string',
          description: 'Defaults to "Travelers\' Choice • TripAdvisor".',
        }),
      ],
    }),
    defineField({
      name: 'planJourney',
      title: 'Plan Journey Section',
      type: 'object',
      fields: [
        defineField({
          name: 'pillImage',
          title: 'Pill Image',
          type: 'image',
          options: {hotspot: true},
          description:
            'Small pill photo above the "2,500 Years of History..." headline.',
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              initialValue:
                'Aerial view of turquoise waves meeting a sandy beach bordered by tropical forest in Sri Lanka.',
            }),
          ],
        }),
        defineField({
          name: 'bannerImage',
          title: 'Wide Scenic Banner Image',
          type: 'image',
          options: {hotspot: true},
          description: 'Wide landscape photo below the "Plan my Journey" button.',
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              initialValue:
                'Misty green valley and cascading waterfall in the central highlands of Sri Lanka',
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Home Page', subtitle: 'Homepage content'}
    },
  },
})