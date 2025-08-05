import PlaceCardSection from "@/src/components/PlaceCardSection";
import { Place } from "@/src/types/place";
import { searchPlace } from "@/src/utils/search";
import { SearchIcon } from "lucide-react-native";
import { useCallback, useState } from "react";
import { Text, TextInput, View } from "react-native";

export default function RootLayout() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchResponse, setSearchResponse] = useState<Place[]>([]);

  const searchCallback = useCallback(() => {
    searchPlace(searchQuery).then((response) => {
      setSearchResponse(response);
    });
  }, [searchQuery]);

  return (
    <View className="flex-1 gap-4 px-4 pt-6">
      <Text className="text-4xl font-bold">검색</Text>
      <View className="flex-row gap-2 border rounded-lg p-2">
        <SearchIcon />

        <TextInput
          className="flex-1"
          placeholder="검색어를 입력하세요"
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={searchCallback}
        />
      </View>

      <PlaceCardSection places={searchResponse} />
    </View>
  );
}
