import CustomHeader from "@/components/CustomHeader";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useUserStore } from "@/store/user";
import axiosInstance from "@/lib/axiosConfig";
import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { colors } from "@/constants/theme";

const SubTopicsPage = () => {
  const [subTopics, setSubTopics] = useState<any[]>([]);
  const { user } = useUserStore();
  const { name, id } = useLocalSearchParams();

  useEffect(() => {
    if (!user || !user.isLoggedIn) {
      router.replace("/(auth)");
    }
  }, [user]);

  useEffect(() => {
    const fetchSubTopics = async () => {
      try {
        if (!user || !user.token) {
          console.warn("User not found in Recoil.");
          return;
        }

        const response = await axiosInstance.get(`/subTopic/topics/${id}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });

        setSubTopics(response.data.data || []);
      } catch (error: any) {
        console.error(
          "Error fetching subjects:",
          error.response?.data || error.message
        );
      }
    };

    fetchSubTopics();
  }, [user]);

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <CustomHeader title="Quiz" />
      <ThemedView style={styles.container}>
        <ThemedText style={styles.heading}>{name}</ThemedText>
      </ThemedView>

      <ScrollView contentContainerStyle={styles.cardContainer}>
        {subTopics.length > 0 ? (
          subTopics.map((sub) => (
            <View key={sub._id}>
              <ThemedView key={sub._id} style={styles.card}>
                <ThemedText style={styles.typeText}>{sub.type}</ThemedText>
                <ThemedText style={styles.subjectText}>{sub.name}</ThemedText>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => {
                    router.push(
                      `/(syllabus)/questions/subTopicQuestions/${sub._id}`
                    );
                  }}
                >
                  <ThemedText style={styles.buttonText}>Start Quiz</ThemedText>
                </TouchableOpacity>
              </ThemedView>
            </View>
          ))
        ) : (
          <ThemedText style={{ textAlign: "center", marginTop: 20 }}>
            No subjects found.
          </ThemedText>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: "#f5f5f5",
    borderBottomColor: "#e0e0e0",
    borderBottomWidth: 1,
    marginBottom: 16,
  },
  heading: {
    fontWeight: "900",
    fontSize: 20,
    color: "#333",
  },
  cardContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: colors.accent,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 1,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    borderTopColor: "#dedede",
    borderTopWidth: 1,
    borderBottomColor: "#dedede",
    borderBottomWidth: 1,
    borderRightColor: "#dedede",
    borderRightWidth: 1,
  },
  subjectText: {
    fontSize: 16,
    fontWeight: "900",
    color: "#333",
    flex: 1,
    flexWrap: "wrap",
  },
  typeText: {
    fontSize: 12,
    fontWeight: "900",
    color: "#000",
    backgroundColor: colors.softAccent,
    padding: 8,
    paddingVertical: 4,
    textAlign: "center",
    borderRadius: 4,
    borderColor: "#ccc",
    borderWidth: 1,
    width: 40,
  },
  button: {
    backgroundColor: "#3F51B5",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  buttonText: {
    fontWeight: 900,
    fontSize: 16,
    color: "#fff",
  },
});

export default SubTopicsPage;
