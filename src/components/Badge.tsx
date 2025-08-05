import { Text, View } from "react-native";

interface Props {
  title: string;
}

export default function Badge({ title }: Props) {
  return (
    <View className="border border-neutral-400 rounded-md px-2 py-1">
      <Text className="text-sm">{title}</Text>
    </View>
  );
}
