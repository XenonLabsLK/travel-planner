import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineField, defineType} from 'sanity'

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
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
  ],
  preview: {
    prepare() {
      return {title: 'Home Page', subtitle: 'Homepage content'}
    },
  },
})
