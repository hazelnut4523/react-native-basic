import { NaverBlog } from "../types/blog";

export async function searchBlog(query: string): Promise<NaverBlog[]> {
  const response = await fetch(
    `https://openapi.naver.com/v1/search/blog.json?query=${query}&display=10`,
    {
      method: "GET",
      headers: {
        "X-Naver-Client-Id": process.env.EXPO_PUBLIC_NAVER_CLIENT_ID ?? "",
        "X-Naver-Client-Secret":
          process.env.EXPO_PUBLIC_NAVER_CLIENT_SECRET ?? "",
      },
    },
  );

  const responseJson = await response.json();

  return responseJson.items.map((item: any) => ({
    title: item.title.replace(/<\/?[A-z]+>/gi, ""),
    link: new URL(item.link),
    author: item.bloggername,
    description: item.description.replace(/<\/?[A-z]+>/gi, ""),
  }));
}
