import NaverBlogCardSection from "@/src/components/BlogCardSection";
import { usePlaceStore } from "@/src/stores/selected_place";
import { NaverBlog } from "@/src/types/blog";
import { searchBlog } from "@/src/utils/search_blog";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function MapScreen() {
  const [blogs, setBlogs] = useState<NaverBlog[]>([]);
  const { selectedPlace } = usePlaceStore();

  useEffect(() => {
    searchBlog(selectedPlace?.title ?? "").then(setBlogs);
  }, [selectedPlace]);

  return (
    <View className="flex-1 gap-4 px-4 pt-6">
      <Text className="text-4xl font-bold">
        {selectedPlace?.title ?? "지도"}
      </Text>

      <View className="w-full aspect-video bg-neutral-300">
        <MapView
          style={{ width: "100%", height: "100%" }}
          provider="google"
          initialRegion={{
            latitude: 37.541,
            longitude: 126.986,
            latitudeDelta: 0.922,
            longitudeDelta: 0.421,
          }}
          region={
            selectedPlace && {
              latitude: selectedPlace.latitude,
              longitude: selectedPlace.longitude,
              latitudeDelta: 0.00922,
              longitudeDelta: 0.00421,
            }
          }
        >
          {selectedPlace && (
            <Marker
              coordinate={{
                latitude: selectedPlace.latitude,
                longitude: selectedPlace.longitude,
              }}
            />
          )}
        </MapView>
      </View>

      <NaverBlogCardSection blogs={blogs} />
    </View>
  );
}
