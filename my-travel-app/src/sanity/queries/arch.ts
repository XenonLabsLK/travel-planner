// Sized via Sanity CDN params (w=900 ≈ 2x the ~420px display width) because
// `next/image` optimization is disabled for the static Pages export.
export const GUIDE_SECTION_QUERY = `{
  "portraitUrl": coalesce(
    *[_type == "homePage" && _id == "homePage"][0].guide.portrait.asset->url + "?w=900&q=85&fm=webp",
    *[_type == "guideSection"][0].portrait.asset->url + "?w=900&q=85&fm=webp"
  )
}`;
