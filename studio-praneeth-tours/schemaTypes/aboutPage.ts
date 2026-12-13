import {defineField, defineType} from 'sanity'

export const aboutPageType = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero Section',
      type: 'object',
      fields: [
        defineField({
          name: 'paragraphOne',
          title: 'First Paragraph',
          type: 'text',
          rows: 4,
          initialValue:
            "I'm Praneeth. Long before I became a licensed chauffeur-guide, the shaded tank paths around Sigiriya, the morning birdcalls in the dry-zone forest, and the quiet backroads between ancient capitals were simply home.",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'paragraphTwo',
          title: 'Second Paragraph',
          type: 'text',
          rows: 4,
          initialValue:
            'I started Praneeth Tours with one simple rule: never treat a trip like a rushed checklist. Every journey is private, unhurried, and shaped around the daylight, weather, and curiosity of the travelers sitting in the car.',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'archImage',
          title: 'Arch Photo',
          type: 'image',
          options: {hotspot: true},
          validation: (rule) => rule.required(),
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              initialValue: 'Sigiriya Home Base',
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'tourCount',
      title: 'Tours / Guests Hosted Count',
      type: 'string',
      description: 'Number shown before the "+" (e.g., 250).',
      initialValue: '250',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'guestPhotos',
      title: 'Photos with Guests (6 Images)',
      type: 'array',
      description: 'Upload up to 6 photos with guests on tour.',
      validation: (rule) => rule.max(6),
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'guideDetails',
      title: 'Guide & Vehicle Details',
      type: 'object',
      fields: [
        defineField({
          name: 'image',
          title: 'Section Image',
          type: 'image',
          options: {hotspot: true},
          validation: (rule) => rule.required(),
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              initialValue: 'Praneeth guiding in Sri Lanka',
            }),
          ],
        }),
        defineField({
          name: 'licence',
          title: 'Guide Licence / Registration',
          type: 'string',
          description: 'SLTDA Chauffeur-Guide licence number or registration detail.',
          initialValue: 'SLTDA Licensed National / Chauffeur-Guide',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'languages',
          title: 'Languages Spoken',
          type: 'array',
          of: [{type: 'string'}],
          description: 'Languages Praneeth speaks (e.g., English, Sinhala, German).',
          initialValue: ['English', 'Sinhala'],
          validation: (rule) => rule.required().min(1),
        }),
        defineField({
          name: 'pickups',
          title: 'Pickup Locations',
          type: 'array',
          of: [{type: 'string'}],
          description:
            'Pickup points offered (e.g., Bandaranaike Airport (CMB), Negombo, Colombo, Sigiriya, Kandy).',
          initialValue: [
            'Bandaranaike International Airport (CMB)',
            'Colombo & Negombo',
            'Sigiriya & Cultural Triangle',
            'Kandy & Hill Country',
          ],
          validation: (rule) => rule.required().min(1),
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {title: 'About Page', subtitle: 'About page content'}
    },
  },
})
