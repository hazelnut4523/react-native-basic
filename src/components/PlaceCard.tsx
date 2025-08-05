import { ChevronRightIcon } from "lucide-react-native";
import { Linking, Pressable, Text, View } from "react-native";
import { Place } from "../types/place";
import Badge from "./Badge";
import { usePlaceStore } from "../stores/selected_place";

interface Props {
  place: Place;
}

export default function PlaceCard({ place }: Props) {
  const { setSelectedPlace } = usePlaceStore();

  return (
    <View className="rounded-md border border-neutral-400 p-4 flex flex-col gap-2 bg-white">
      <View className="flex flex-row justify-between">
        {/* 배지 부분 */}
        <View className="flex flex-row gap-2 flex-1 line-clamp-1">
          <Badge title={place.category} />
        </View>

        {/* 바로가기 버튼 부분 */}
        {place.link && (
          <Pressable
            onPress={() => {
              if (place.link) {
                Linking.openURL(place.link.toString());
              }
            }}
          >
            <View className="flex flex-row items-center gap-1">
              <Text>바로가기</Text>
              <ChevronRightIcon size={20} />
            </View>
          </Pressable>
        )}
      </View>

      {/* 가로선 */}
      <View className="w-full h-[1px] bg-neutral-400" />

      {/* 제목 부분 */}
      <Pressable onPress={() => setSelectedPlace(place)}>
        <Text className="text-xl font-bold">{place.title}</Text>
      </Pressable>

      {/* 지번 */}
      <View className="flex flex-row gap-2">
        <Text className="text-sm">지번</Text>
        <Text className="text-neutral-500 text-sm line-clamp-1">
          {place.address}
        </Text>
      </View>

      {/* 도로명 주소 */}
      <View className="flex flex-row gap-2">
        <Text className="text-sm">도로명</Text>
        <Text className="text-neutral-500 text-sm line-clamp-1">
          {place.roadAddress}
        </Text>
      </View>

      {/* 전화번호 */}
      <View className="flex flex-row gap-2">
        <Text className="text-sm">전화번호</Text>
        <Text className="text-neutral-500 text-sm line-clamp-1">
          {place.phone ?? "-"}
        </Text>
      </View>
    </View>
  );
}
