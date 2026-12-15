import {
  defineArrayMember,
  defineField,
  defineType,
  type ImageRule,
  type StringRule,
} from "sanity";

const destinationRegionOptions = [
  { title: "Ancient Cities", value: "Ancient Cities" },
  { title: "Coastal Beaches", value: "Coastal Beaches" },
  { title: "Cultural Triangle", value: "Cultural Triangle" },
  { title: "Wildlife & National Park", value: "Wildlife & National Park" },
  { title: "Hill Country", value: "Hill Country" },
];

const detailImageField = (name: string, title: string, required = true) =>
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
        ...(required
          ? {
              validation: (rule: StringRule) =>
                rule.required().min(8).max(125),
            }
          : {}),
      }),
    ],
    ...(required
      ? { validation: (rule: ImageRule) => rule.required() }
      : {}),
  });

export const destinationType = defineType({
  name: "destination",
  title: "Destination",
  type: "document",
  groups: [
    { name: "listing", title: "Listing" },
    { name: "media", title: "Images" },
    { name: "details", title: "Destination Details" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "listing",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "listing",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "region",
      title: "Primary Region",
      type: "string",
      group: "listing",
      description: "Choose the main region this destination belongs to.",
      options: { list: destinationRegionOptions, layout: "dropdown" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "secondaryRegions",
      title: "Secondary Regions",
      type: "array",
      group: "listing",
      description: "Optional additional regions this destination belongs to.",
      of: [defineArrayMember({ type: "string" })],
      options: {
        list: destinationRegionOptions,
      },
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: "places",
      title: "Places Label",
      type: "string",
      group: "listing",
      description: "Optional short list of nearby places shown on the destinations page.",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      group: "listing",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
      group: "seo",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      group: "seo",
      rows: 3,
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      group: "media",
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
    defineField({
      name: "heroHeadline",
      title: "Hero Headline",
      type: "string",
      group: "details",
      description:
        "Optional italic headline below the destination name, e.g. “Sigiriya: The Lion’s Legacy”.",
    }),
    defineField({
      name: "detailDescription",
      title: "Description",
      type: "text",
      group: "details",
      rows: 5,
    }),
    defineField({
      name: "activities",
      title: "Top Activities",
      type: "array",
      group: "details",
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
      validation: (Rule) => Rule.max(6),
    }),
    defineField({
      name: "activitiesFeatureImage",
      title: "Top Activities Section Image",
      type: "image",
      group: "media",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "activitiesImageCaption",
      title: "Activities Image Caption",
      type: "string",
      group: "media",
    }),
    defineField({
      name: "quickFacts",
      title: "Quick Facts",
      type: "array",
      group: "details",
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
      group: "details",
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
      group: "details",
      rows: 3,
    }),
    defineField({
      name: "landmarks",
      title: "Landmarks",
      type: "array",
      group: "details",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "description", type: "text", validation: (Rule) => Rule.required() }),
            detailImageField("image", "Landmark Image", false),
          ],
          preview: { select: { title: "title", media: "image" } },
        }),
      ],
      validation: (Rule) => Rule.max(6),
    }),
    defineField({
      name: "closingTitle",
      title: "Closing CTA Heading",
      type: "string",
      group: "details",
      description: "Short centered heading above the final contact button.",
    }),
    defineField({
      name: "closingDescription",
      title: "Closing CTA Description",
      type: "text",
      group: "details",
      rows: 3,
      description: "Brief supporting copy below the closing heading.",
    }),
    defineField({
      name: "closingQuote",
      title: "Closing Quote",
      type: "text",
      group: "details",
      rows: 2,
      description: "Optional handwritten-style line above the closing heading.",
    }),
    defineField({
      name: "closingCtaLabel",
      title: "Closing CTA Button Label",
      type: "string",
      group: "details",
      description: "Optional label for the main contact button at the end of the page.",
    }),
    defineField({
      name: "closingCtaTour",
      title: "Closing CTA Tour",
      type: "reference",
      group: "details",
      to: [{ type: "tour" }],
      description: "Optional tour detail page opened by the closing CTA button.",
      options: { disableNew: true },
    }),
  ],
});