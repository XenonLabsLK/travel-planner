export const GUIDE_SECTION_QUERY = `{
  "portraitUrl": coalesce(
    *[_type == "homePage" && _id == "homePage"][0].guide.portrait.asset->url,
    *[_type == "guideSection"][0].portrait.asset->url
  ),
  "googleReviewCount": *[_type == "homePage" && _id == "homePage"][0].guide.googleReviewCount,
  "googleLabel": *[_type == "homePage" && _id == "homePage"][0].guide.googleLabel,
  "tripadvisorReviewCount": *[_type == "homePage" && _id == "homePage"][0].guide.tripadvisorReviewCount,
  "tripadvisorLabel": *[_type == "homePage" && _id == "homePage"][0].guide.tripadvisorLabel
}`;
