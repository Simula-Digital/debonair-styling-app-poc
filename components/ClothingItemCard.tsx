import { Image, Text, TouchableOpacity, View } from "react-native";

type ClothingItemProps = {
  name: string;
  category: string;
  image: string;
};

export default function ClothingItemCard({
  name,
  category,
  image,
}: ClothingItemProps) {
  return (
    <TouchableOpacity className="bg-white rounded-2xl m-2 shadow-md overflow-hidden">
      <Image source={{ uri: image }} className="h-48 w-full" />
      <View className="p-3">
        <Text className="text-lg font-semibold">{name}</Text>
        <Text className="text-gray-500">{category}</Text>
      </View>
    </TouchableOpacity>
  );
}
