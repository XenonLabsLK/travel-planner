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
      validation: (rule) => rule.unique().max(3).error('Choose no more than three destinations.'),
    }),
    defineField({
      name: 'featuredTours',
      title: 'Tours on the Home Page',
      description:
        'Choose up to seven tours and arrange them in the order they should appear in the home page tour pager. Leave empty to show the first seven tours.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'tour'}],
        }),
      ],
      validation: (rule) => rule.unique().max(7).error('Choose no more than seven tours.'),
    }),
    defineField({
      name: 'featuredBlogPosts',
      title: 'Featured Blog Posts',
      description:
        'Choose up to three blog posts and arrange them in the order they should appear on the home page.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'post'}],
        }),
      ],
      validation: (rule) => rule.unique().max(3).error('Choose no more than three blog posts.'),
    }),
    defineField({
      name: 'hero',
      title: 'Home Hero Section',
      type: 'object',
      fields: [
        defineField({
          name: 'galleryImages',
          title: 'Hero Background Images',
          description:
            'Add up to four photos for the home page hero. They crossfade as full-screen backgrounds, and the four-line indicator in the bottom-right corner shows which one is active.',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'image',
              options: {hotspot: true},
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt Text',
                  type: 'string',
                  validation: (rule) => rule.required().min(8).max(125),
                }),
              ],
              preview: {select: {title: 'alt', media: 'asset'}},
            }),
          ],
          validation: (rule) =>
            rule.max(4).error('Choose no more than four hero images.'),
        }),
      ],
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
      ],
    }),
    defineField({
      name: 'planJourney',
      title: 'Plan Journey Section',
      type: 'object',
      fields: [
        defineField({
          name: 'pillImage',
          title: 'Pill Image (Deprecated)',
          type: 'image',
          hidden: true,
          readOnly: true,
          deprecated: {
            reason: 'No longer displayed on the homepage; retained to preserve existing content.',
          },
          options: {hotspot: true},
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
        defineField({
          name: 'faqs',
          title: 'Homepage FAQs',
          description:
            'Questions displayed below the scenic Plan Journey section on the home page.',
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
                  type: 'array',
                  of: [
                    defineArrayMember({
                      type: 'block',
                      styles: [{title: 'Normal', value: 'normal'}],
                      marks: {
                        decorators: [
                          {title: 'Strong', value: 'strong'},
                          {title: 'Emphasis', value: 'em'},
                        ],
                        annotations: [
                          {
                            title: 'Link',
                            name: 'link',
                            type: 'object',
                            fields: [
                              defineField({
                                name: 'href',
                                title: 'URL',
                                type: 'string',
                                description:
                                  'Use an internal path like /contact or a full https:// URL.',
                                validation: (rule) =>
                                  rule.required().custom((href) => {
                                    if (typeof href !== 'string' || !href.trim()) {
                                      return 'A link URL or internal path is required.'
                                    }
                                    if (
                                      href.startsWith('/') &&
                                      !href.startsWith('//') &&
                                      !href.includes('\\')
                                    ) {
                                      return true
                                    }
                                    try {
                                      const protocol = new URL(href).protocol
                                      return ['http:', 'https:', 'mailto:', 'tel:'].includes(
                                        protocol,
                                      )
                                        ? true
                                        : 'Use an http, https, mailto, tel URL, or an internal path starting with /.'
                                    } catch {
                                      return 'Enter a valid URL or an internal path starting with /.'
                                    }
                                  }),
                              }),
                            ],
                          },
                        ],
                      },
                    }),
                  ],
                  validation: (rule) => rule.required(),
                }),
              ],
              preview: {select: {title: 'question'}},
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
