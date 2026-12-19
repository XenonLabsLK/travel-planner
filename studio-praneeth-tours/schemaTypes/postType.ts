import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const postType = defineType({
  name: 'post',
  title: 'Blog Posts',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'listing', title: 'Listing'},
    {name: 'hero', title: 'Hero Images'},
    {name: 'content', title: 'Content'},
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
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      group: 'listing',
      rows: 3,
      description: 'Short summary shown on the blog listing and used as the meta description fallback.',
      validation: (rule) => rule.required().max(165),
    }),
    defineField({
      name: 'authorName',
      title: 'Author',
      type: 'string',
      group: 'listing',
      initialValue: 'Praneeth',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      group: 'listing',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Heading 2', value: 'h2'},
            {title: 'Heading 3', value: 'h3'},
            {title: 'Quote', value: 'blockquote'},
          ],
          lists: [
            {title: 'Bullet', value: 'bullet'},
            {title: 'Numbered', value: 'number'},
          ],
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
                    description: 'Use an internal path like /destinations/galle or a full https:// URL.',
                    validation: (Rule) =>
                      Rule.required().custom((href) => {
                        if (typeof href !== 'string' || !href.trim()) {
                          return 'A link URL or internal path is required.'
                        }
                        if (href.startsWith('/')) return true
                        try {
                          new URL(href)
                          return true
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
    defineField({
      name: 'heroImages',
      title: 'Slideshow Images',
      type: 'array',
      group: 'hero',
      description:
        'Up to 4 images for the post hero slideshow. The first image is the lead.',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
            }),
          ],
        }),
      ],
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: 'relatedDestination',
      title: 'Related Destination',
      type: 'reference',
      group: 'content',
      to: [{type: 'destination'}],
      description: 'Optional destination this post links to (shown as a CTA and an internal link).',
    }),
    defineField({
      name: 'relatedTour',
      title: 'Related Tour',
      type: 'reference',
      group: 'content',
      to: [{type: 'tour'}],
      description: 'Optional tour this post links to.',
    }),
    defineField({
      name: 'seo',
      type: 'object',
      group: 'seo',
      fields: [
        defineField({name: 'title', type: 'string', validation: (rule) => rule.max(80)}),
        defineField({
          name: 'description',
          type: 'text',
          validation: (rule) => rule.max(200),
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {title: 'title', subtitle: 'publishedAt'},
  },
})
