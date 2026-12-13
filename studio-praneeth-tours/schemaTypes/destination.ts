import { defineArrayMember, defineField, defineType } from "sanity";

const destinationRegionOptions = [
  { title: "Ancient Cities", value: "Ancient Cities" },
  { title: "Coastal Beaches", value: "Coastal Beaches" },
  { title: "Cultural Triangle", value: "Cultural Triangle" },
  { title: "Wildlife & National Park", value: "Wildlife & National Park" },
  { title: "Hill Country", value: "Hill Country" },
];

const detailImageField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alt Text",
        type: "string",
        validation: (Rule) => Rule.required().min(8).max(125),
      }),
    ],
    validation: (Rule) => Rule.required(),
  });

export const destinationType = defineType({
  name: "destination",
  title: "Destination",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "region",
      title: "Primary Region",
      type: "string",
      description: "Choose the main region this destination belongs to.",
      options: { list: destinationRegionOptions, layout: "dropdown" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "secondaryRegions",
      title: "Secondary Regions",
      type: "array",
      description: "Optional additional regions this destination belongs to.",
      of: [
        defineArrayMember({
          type: "string",
          options: {
            list: destinationRegionOptions,
            layout: "dropdown",
          },
        }),
      ],
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: "places",
      title: "Places Label",
      type: "string",
      description: "Optional short list of nearby places shown on the destinations page.",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (Rule) => Rule.required().min(8).max(125),
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    detailImageField("heroImage", "Destination Page Hero Image"),
    defineField({
      name: "heroHeadline",
      title: "Hero Headline",
      type: "string",
      description:
        "Optional italic headline below the destination name, e.g. “Sigiriya: The Lion’s Legacy”.",
    }),
    defineField({
      name: "detailDescription",
      title: "Description",
      type: "text",
      rows: 5,
    }),
    defineField({
      name: "coordinates",
      title: "Coordinates",
      type: "string",
      description: "Optional coordinates shown on the destination hero.",
    }),
    defineField({
      name: "heritageLabel",
      title: "Heritage Label",
      type: "string",
      description: "Optional designation shown on the destination hero.",
    }),
    defineField({
      name: "activities",
      title: "Top Activities",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "description", type: "text", validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
      validation: (Rule) => Rule.max(4),
    }),
    detailImageField("activitiesFeatureImage", "Top Activities Section Image"),
    defineField({
      name: "activitiesImageCaption",
      title: "Activities Image Caption",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "quickFacts",
      title: "Quick Facts",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "value", type: "string", validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
    }),
    defineField({
      name: "localAdvice",
      title: "Local Advice",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "value", type: "string", validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
    }),
    defineField({
      name: "itineraryTip",
      title: "Itinerary Tip",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "landmarks",
      title: "Landmarks",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "description", type: "text", validation: (Rule) => Rule.required() }),
            detailImageField("image", "Landmark Image"),
          ],
          preview: { select: { title: "title", media: "image" } },
        }),
      ],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: "closingTitle",
      title: "Closing CTA Heading",
      type: "string",
      description: "Short centered heading above the final contact button.",
    }),
    defineField({
      name: "closingDescription",
      title: "Closing CTA Description",
      type: "text",
      rows: 3,
      description: "Brief supporting copy below the closing heading.",
    }),
    defineField({
      name: "closingQuote",
      title: "Closing Quote",
      type: "text",
      rows: 2,
      description: "Optional handwritten-style line above the closing heading.",
    }),
    defineField({
      name: "closingCtaLabel",
      title: "Closing CTA Button Label",
      type: "string",
      description: "Optional label for the main contact button at the end of the page.",
    }),
    defineField({
      name: "closingCtaTour",
      title: "Closing CTA Tour",
      type: "reference",
      to: [{ type: "tour" }],
      description: "Optional tour detail page opened by the closing CTA button.",
      options: { disableNew: true },
    }),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      validation: (Rule) => Rule.required().integer().positive(),
    }),
  ],
  orderings: [
    {
      title: "Manual Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
});