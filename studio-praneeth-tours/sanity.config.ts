import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Praneeth Tours',

  projectId: 'nwg23tw6',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem()
              .title("Home Page")
              .id("homePage")
              .child(
                S.document()
                  .schemaType("homePage")
                  .documentId("homePage"),
              ),
            S.listItem()
              .title("About Page")
              .id("aboutPage")
              .child(
                S.document()
                  .schemaType("aboutPage")
                  .documentId("aboutPage"),
              ),
            S.listItem()
              .title("Tours Landing Page")
              .id("toursLandingPage")
              .child(
                S.document()
                  .schemaType("toursLandingPage")
                  .documentId("toursLandingPage"),
              ),
            S.listItem()
              .title("Customer Reviews")
              .id("testimonials")
              .child(
                S.document()
                  .schemaType("testimonials")
                  .documentId("testimonials"),
              ),
            S.listItem()
              .title("Destinations Landing Page")
              .id("destinationsLandingPage")
              .child(
                S.document()
                  .schemaType("destinationsLandingPage")
                  .documentId("destinationsLandingPage"),
              ),
            S.divider(),
            ...S.documentTypeListItems().filter(
              (item) =>
                item.getId() !== "homePage" &&
                item.getId() !== "aboutPage" &&
                item.getId() !== "toursLandingPage" &&
                item.getId() !== "testimonials" &&
                item.getId() !== "destinationsLandingPage",
            ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})
