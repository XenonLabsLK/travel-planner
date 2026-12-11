import { defineField, defineType } from "sanity";

export const guideSection = defineType({
  name: "guideSection",
  title: "Guide Section",
  type: "document",
  fields: [
    defineField({
      name: "portrait",
      title: "Guide Portrait",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      media: "portrait",
    },
    prepare({ media }) {
      return {
        title: "Guide Portrait",
        media,
      };
    },
  },
});
