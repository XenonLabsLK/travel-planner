export const GUIDE_SECTION_QUERY = `{
  "portraitUrl": coalesce(
    *[_type == "homePage" && _id == "homePage"][0].guide.portrait.asset->url,
    *[_type == "guideSection"][0].portrait.asset->url
  )
}`;
