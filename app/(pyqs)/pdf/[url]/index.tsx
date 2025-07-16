import React, { useEffect } from "react";
import { View, StyleSheet, Alert, Text } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { WebView } from "react-native-webview";
import CustomHeader from "@/components/CustomHeader";

const ViewPDFPage = () => {
  const { url } = useLocalSearchParams();

  useEffect(() => {
    if (!url) {
      Alert.alert("Invalid URL", "No URL provided");
      router.back();
    }
  }, [url]);

  if (!url) return null;

  const encodedUrl = encodeURIComponent(url as string);
  const viewerUrl = `https://mozilla.github.io/pdf.js/web/viewer.html?file=${encodeURIComponent(url as string)}`;


  return (
    <View style={styles.container}>
      <CustomHeader title="View PDF" />
      <WebView
        source={{ uri: viewerUrl }}
        startInLoadingState
        renderLoading={() => (
          <View style={styles.loader}>
            <Text>Loading...</Text>
          </View>
        )}
        style={styles.webview}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default ViewPDFPage;
