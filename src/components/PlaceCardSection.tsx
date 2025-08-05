import { FlatList, View } from "react-native";
import { Place } from "../types/place";
import PlaceCard from "./PlaceCard";

interface Props {
  places: Place[];
}

export default function PlaceCardSection(props: Props) {
  return (
    <FlatList
      data={props.places}
      renderItem={({ item }) => <PlaceCard place={item} />}
      ItemSeparatorComponent={() => <View className="h-2" />}
    />
  );
}
