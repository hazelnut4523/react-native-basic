import { FlatList, View } from "react-native";
import { NaverBlog } from "../types/blog";
import NaverBlogCard from "./BlogCard";

interface Props {
  blogs: NaverBlog[];
}

export default function NaverBlogCardSection(props: Props) {
  return (
    <FlatList
      data={props.blogs}
      renderItem={({ item }) => <NaverBlogCard blog={item} />}
      ItemSeparatorComponent={() => <View className="h-2" />}
    />
  );
}
