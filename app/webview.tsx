import { useLocalSearchParams } from "expo-router";
import { WebView } from "react-native-webview";

export default function WebShop() {
  const { url } = useLocalSearchParams<{ url: string }>();
  return <WebView source={{ uri: decodeURIComponent(url) }} />;
}
