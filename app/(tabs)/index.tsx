import { outfits } from "@/data/outfits";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  Platform,
  ScrollView,
  Share,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import type { Outfit } from "@/data/outfits";

const parsePrice = (value: string): number => {
  const n = Number(value.replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

function calculateTotal(outfit: Outfit): string {
  const total = outfit.items.reduce(
    (sum, item) => sum + parsePrice(item.price),
    0
  );
  return total.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export default function WardrobeScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [likes, setLikes] = useState(
    outfits.map(() => Math.floor(Math.random() * 300 + 20))
  );
  const [liked, setLiked] = useState(outfits.map(() => false));
  async function onShare() {
    try {
      await Share.share({
        message: `Check out this outfit from Debonair: ${currentOutfit.title}!`,
      });
    } catch (error) {
      console.log("Share failed:", error);
    }
  }

  const [selectedItem, setSelectedItem] = useState<{
    name: string;
    category: string;
    brand: string;
    size: string;
    price: string;
  } | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showWhyModal, setShowWhyModal] = useState(false);

  const scrollRef = useRef<ScrollView>(null);
  const currentOutfit = outfits[currentIndex];

  function nextOutfit() {
    setIsLoading(true);
    scrollRef.current?.scrollTo({ y: 0, animated: true });

    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % outfits.length);
      setIsLoading(false);
    }, 1000); // 3-second mock AI generation delay
  }

  function getWhyThisLook(outfitId: number) {
    switch (outfitId) {
      case 1:
        return {
          activity: [
            "You’ve recently liked several #SmartCasual outfits.",
            "You tend to prefer neutral tones with metallic accessories.",
            "Most of your saved looks feature leather or fitted jackets.",
          ],
          trends: [
            "Structured outerwear and minimal layering are trending this week (+14%).",
            "Influencers in your area are leaning toward modern monochrome palettes.",
          ],
          calendar: [
            "Dinner reservation at The Glasshouse, 7 PM.",
            "Suggested vibe: Smart casual eveningwear.",
          ],
        };
      case 2:
        return {
          activity: [
            "You’ve liked multiple relaxed fits tagged #UrbanMinimalist.",
            "You tend to choose cotton and oversized silhouettes.",
            "Most of your favorite outfits include black or gray tones.",
          ],
          trends: [
            "Neutral streetwear is trending among local creators.",
            "Casual layering with an overshirt is up 9% this week.",
          ],
          calendar: [
            "No formal events today — perfect for a relaxed fit.",
            "Suggested vibe: Minimalist daywear.",
          ],
        };
      case 3:
        return {
          activity: [
            "You’ve saved multiple soft-toned outfits tagged #WeekendStyle.",
            "You seem to prefer denim-based combinations.",
            "Most of your past likes have casual accessories and relaxed fits.",
          ],
          trends: [
            "Earthy tones and washed denim are up 11% this week.",
            "‘Soft streetwear’ is trending on Debonair community posts.",
          ],
          calendar: [
            "Afternoon meetup with friends — outdoors.",
            "Suggested vibe: Light, comfortable streetwear.",
          ],
        };
      default:
        return {
          activity: ["Analyzing your wardrobe..."],
          trends: ["Fetching current fashion trends..."],
          calendar: ["Reading your upcoming events..."],
        };
    }
  }

  return (
    <ScrollView ref={scrollRef} style={{ flex: 1, backgroundColor: "#f9f9f9" }}>
      <View style={{ padding: 16 }}>
        {isLoading ? (
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
              height: 500,
            }}
          >
            <Text style={{ fontSize: 22, fontWeight: "600", marginBottom: 12 }}>
              Analyzing your preferences...
            </Text>
            <Text style={{ color: "#555" }}>
              Generating your look of the day 👗
            </Text>
          </View>
        ) : (
          <>
            <Text style={{ fontSize: 28, fontWeight: "bold", marginBottom: 8 }}>
              Your Look Today
            </Text>
            <Text style={{ color: "#555", marginBottom: 16 }}>
              Suggested based on your preferences and current trends
            </Text>
            <Text style={{ fontSize: 20, fontWeight: "600", marginBottom: 10 }}>
              {currentOutfit.title}
            </Text>

            <Image
              source={currentOutfit.image}
              style={{
                width: "100%",
                height: 400,
                borderRadius: 20,
                marginBottom: 20,
              }}
              resizeMode="cover"
            />
            <TouchableOpacity
              onPress={() => setShowWhyModal(true)}
              style={{
                alignSelf: "flex-start",
                backgroundColor: "#eee",
                borderRadius: 20,
                paddingVertical: 4,
                paddingHorizontal: 10,
                marginBottom: 16,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 16 }}>ℹ️</Text>
              <Text style={{ marginLeft: 6, fontWeight: "500" }}>
                Why this look?
              </Text>
            </TouchableOpacity>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 20,
                }}
              >
                {/* Like button */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <TouchableOpacity
                    onPress={() => {
                      const updatedLikes = [...likes];
                      const updatedLiked = [...liked];
                      if (updatedLiked[currentIndex]) {
                        updatedLikes[currentIndex] -= 1;
                        updatedLiked[currentIndex] = false;
                      } else {
                        updatedLikes[currentIndex] += 1;
                        updatedLiked[currentIndex] = true;
                      }
                      setLikes(updatedLikes);
                      setLiked(updatedLiked);
                    }}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      paddingVertical: 6,
                      paddingHorizontal: 12,
                      borderRadius: 20,
                      backgroundColor: liked[currentIndex] ? "#000" : "#eee",
                      marginRight: 10,
                    }}
                  >
                    <Text
                      style={{
                        color: liked[currentIndex] ? "#fff" : "#000",
                        fontSize: 16,
                      }}
                    >
                      {liked[currentIndex] ? "❤️" : "🤍"}
                    </Text>
                    <Text
                      style={{
                        color: liked[currentIndex] ? "#fff" : "#000",
                        fontWeight: "600",
                        marginLeft: 6,
                      }}
                    >
                      {likes[currentIndex]}
                    </Text>
                  </TouchableOpacity>
                  <Text style={{ color: "#777" }}>people liked this look</Text>
                </View>
                {/* Share button */}
                <TouchableOpacity
                  onPress={onShare}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    backgroundColor: "#eee",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 10,
                  }}
                >
                  <Text style={{ fontSize: 18 }}>🔗</Text>
                </TouchableOpacity>
              </View>
            </View>

            <Text style={{ fontSize: 20, fontWeight: "600", marginBottom: 10 }}>
              {currentOutfit.title}
            </Text>

            <FlatList
              data={currentOutfit.items}
              keyExtractor={(item) => item.name}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    setSelectedItem(item);
                    setShowModal(true);
                  }}
                  activeOpacity={0.8}
                  style={{
                    backgroundColor: "white",
                    borderRadius: 12,
                    padding: 12,
                    marginBottom: 10,
                    shadowColor: "#000",
                    shadowOpacity: 0.05,
                    shadowRadius: 4,
                    elevation: 2,
                  }}
                >
                  <Text style={{ fontWeight: "600", fontSize: 16 }}>
                    {item.name}
                  </Text>
                  <Text style={{ color: "#777" }}>
                    {item.category} • {item.brand}
                  </Text>
                  <Text style={{ color: "#777" }}>Size: {item.size}</Text>
                  <Text
                    style={{ color: "#000", fontWeight: "500", marginTop: 4 }}
                  >
                    {item.price}
                  </Text>
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              onPress={nextOutfit}
              disabled={isLoading}
              style={{
                backgroundColor: "black",
                borderRadius: 12,
                padding: 14,
                alignItems: "center",
                marginTop: 20,
                opacity: isLoading ? 0.6 : 1,
              }}
            >
              <Text style={{ color: "white", fontWeight: "600", fontSize: 16 }}>
                ✨ Generate New Look
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                const query = currentOutfit.items
                  .map((item) => `${item.brand} ${item.name}`)
                  .join(" ");
                const url = `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(
                  query
                )}`;

                if (Platform.OS === "web") {
                  // Open in new browser tab
                  window.open(url, "_blank");
                } else {
                  // Open inside the app’s WebView
                  router.push(`/webview?url=${encodeURIComponent(url)}`);
                }
              }}
              style={{
                borderColor: "black",
                borderWidth: 1,
                borderRadius: 12,
                padding: 14,
                alignItems: "center",
                marginTop: 12,
              }}
            >
              <Text style={{ color: "black", fontWeight: "600", fontSize: 16 }}>
                🛍️ Buy Full Outfit ({calculateTotal(currentOutfit)})
              </Text>
            </TouchableOpacity>

            {/* Item Detail Modal */}
            {selectedItem && (
              <Modal
                visible={showModal}
                transparent
                animationType="slide"
                onRequestClose={() => setShowModal(false)}
              >
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    backgroundColor: "rgba(0,0,0,0.5)",
                    padding: 20,
                  }}
                >
                  <View
                    style={{
                      backgroundColor: "white",
                      borderRadius: 20,
                      padding: 24,
                    }}
                  >
                    {/* Title */}
                    <Text
                      style={{
                        fontSize: 22,
                        fontWeight: "bold",
                        marginBottom: 6,
                      }}
                    >
                      {selectedItem.name}
                    </Text>
                    <Text style={{ color: "#777", marginBottom: 12 }}>
                      {selectedItem.brand} • {selectedItem.category}
                    </Text>

                    {/* Details */}
                    <View
                      style={{
                        borderTopWidth: 1,
                        borderColor: "#eee",
                        paddingTop: 12,
                        marginBottom: 12,
                      }}
                    >
                      <Text style={{ color: "#555", marginBottom: 6 }}>
                        Size: {selectedItem.size}
                      </Text>
                      <Text
                        style={{
                          fontSize: 18,
                          fontWeight: "700",
                          color: "#000",
                        }}
                      >
                        {selectedItem.price}
                      </Text>
                    </View>

                    {/* Buy Button */}
                    <TouchableOpacity
                      onPress={() => {
                        const url = `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(
                          `${selectedItem.brand} ${selectedItem.name}`
                        )}`;

                        if (Platform.OS === "web") {
                          // Open in new browser tab
                          window.open(url, "_blank");
                        } else {
                          // Open inside the app’s WebView
                          router.push(
                            `/webview?url=${encodeURIComponent(url)}`
                          );
                        }
                      }}
                      style={{
                        backgroundColor: "black",
                        borderRadius: 10,
                        paddingVertical: 12,
                        alignItems: "center",
                        marginBottom: 10,
                      }}
                    >
                      <Text
                        style={{
                          color: "white",
                          fontWeight: "600",
                          fontSize: 16,
                        }}
                      >
                        Buy Item
                      </Text>
                    </TouchableOpacity>

                    {/* Close Button */}
                    <TouchableOpacity
                      onPress={() => setShowModal(false)}
                      style={{
                        borderColor: "black",
                        borderWidth: 1,
                        borderRadius: 10,
                        paddingVertical: 10,
                        alignItems: "center",
                      }}
                    >
                      <Text
                        style={{
                          color: "black",
                          fontWeight: "600",
                          fontSize: 16,
                        }}
                      >
                        Close
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Modal>
            )}
            {/* WHY THIS LOOK MODAL */}
            <Modal
              visible={showWhyModal}
              transparent
              animationType="fade"
              onRequestClose={() => setShowWhyModal(false)}
            >
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  backgroundColor: "rgba(0,0,0,0.5)",
                  padding: 20,
                }}
              >
                <View
                  style={{
                    backgroundColor: "white",
                    borderRadius: 20,
                    padding: 24,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 22,
                      fontWeight: "700",
                      marginBottom: 10,
                    }}
                  >
                    Why This Look
                  </Text>

                  {(() => {
                    const why = getWhyThisLook(currentOutfit.id);
                    return (
                      <>
                        <Text style={{ color: "#333", marginBottom: 8 }}>
                          🧠 Based on your recent activity:
                        </Text>
                        <View style={{ marginLeft: 12, marginBottom: 16 }}>
                          {why.activity.map((line, i) => (
                            <Text key={`a-${i}`}>• {line}</Text>
                          ))}
                        </View>

                        <Text style={{ color: "#333", marginBottom: 8 }}>
                          📈 Trending influence:
                        </Text>
                        <View style={{ marginLeft: 12, marginBottom: 16 }}>
                          {why.trends.map((line, i) => (
                            <Text key={`t-${i}`}>• {line}</Text>
                          ))}
                        </View>

                        <Text style={{ color: "#333", marginBottom: 8 }}>
                          📅 Calendar insight:
                        </Text>
                        <View style={{ marginLeft: 12, marginBottom: 16 }}>
                          {why.calendar.map((line, i) => (
                            <Text key={`c-${i}`}>• {line}</Text>
                          ))}
                        </View>
                      </>
                    );
                  })()}

                  <TouchableOpacity
                    onPress={() => setShowWhyModal(false)}
                    style={{
                      backgroundColor: "black",
                      borderRadius: 10,
                      paddingVertical: 12,
                      alignItems: "center",
                      marginTop: 10,
                    }}
                  >
                    <Text style={{ color: "white", fontWeight: "600" }}>
                      Close
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
          </>
        )}
      </View>
    </ScrollView>
  );
}
