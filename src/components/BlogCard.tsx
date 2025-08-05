import { Linking, Pressable, Text, View } from "react-native";
import { NaverBlog } from "../types/blog";
import { ChevronRightIcon, UserIcon } from "lucide-react-native";

interface Props {
  blog: NaverBlog;
}

export default function NaverBlogCard({ blog }: Props) {
  return (
    <View className="flex flex-col gap-2 border rounded-md p-4 border-neutral-400">
      <View className="flex flex-row gap-4 items-center justify-between">
        {/* 제목 부분 */}
        <Text className="text-xl font-bold flex-1 line-clamp-1">
          {blog.title}
        </Text>

        {blog.link && (
          <Pressable
            onPress={() => {
              if (blog.link) {
                Linking.openURL(blog.link.toString());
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

      {/* 요약 */}
      <Text className="text-neutral-500 text-sm line-clamp-3">
        {blog.description}
      </Text>

      <View className="flex flex-row gap-2 items-center">
        <UserIcon size={16} />
        <Text>{blog.author}</Text>
      </View>
    </View>
  );
}
