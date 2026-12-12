export const GUIDE_SECTION_QUERY = `*[_type == "guideSection"][0]{
  "portraitUrl": portrait.asset->url
}`;
