import { ScrollView, Text, View } from "react-native";
import ClothingItemCard from "../components/ClothingItemCard";
import { wardrobeData } from "../data/wardrobeData";

export default function WardrobeScreen() {
  return (
    <View className="flex-1 bg-gray-50 p-4">
      <Text className="text-2xl font-bold mb-4">My Wardrobe</Text>
      <ScrollView>
        {wardrobeData.map((item) => (
          <ClothingItemCard
            key={item.id}
            name={item.name}
            category={item.category}
            image={item.image}
          />
        ))}
      </ScrollView>
    </View>
  );
}
