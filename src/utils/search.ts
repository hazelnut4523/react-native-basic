import { Place } from "../types/place";

export async function searchPlace(query: string): Promise<Place[]> {
  const response = await fetch(
    `https://openapi.naver.com/v1/search/local.json?query=${query}&display=10`,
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
    title: item.title.replaceAll(/<b>(.*)<\/b>/gi, "$1"),
    address: item.address,
    roadAddress: item.roadAddress,
    phone: item.telephone !== "" ? item.telephone : undefined,
    link: item.link !== "" ? new URL(item.link) : undefined,
    category: item.category.split(">")[0],
    latitude: Number(item.mapy) / 1e7,
    longitude: Number(item.mapx) / 1e7,
  }));
}
