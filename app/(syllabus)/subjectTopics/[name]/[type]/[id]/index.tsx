import CustomHeader from "@/components/CustomHeader";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useUserStore } from "@/store/user";
import axiosInstance from "@/lib/axiosConfig";
import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import Feather from '@expo/vector-icons/Feather';
import { colors } from "@/constants/theme";

const SubjectTopicsPage = () => {
  const [subjectTopics, setSubjectTopics] = useState<any[]>([]);
  const { user } = useUserStore();

  const { type, id, name } = useLocalSearchParams();

  useEffect(() => {
    if (!user || !user.isLoggedIn) {
      router.replace("/(auth)");
    }
  }, [user]);

  useEffect(() => {
    const fetchSubjectTopicsByPaperId = async () => {
      try {
        if (!user || !user.token) {
          console.warn("User not found in Recoil.");
          return;
        }
        const response = await axiosInstance.get(`/subjectTopic/topics/${id}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });

        setSubjectTopics(response.data.data || []);
      } catch (error: any) {
        console.error(
          "Error fetching subjects:",
          error.response?.data || error.message
        );
      }
    };
    const fetchSubjectTopicsBySectionId = async () => {
      try {
        if (!user || !user.token) {
          console.warn("User not found in Recoil.");
          return;
        }
        const response = await axiosInstance.get(`/paperSection/topics/${id}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });

        setSubjectTopics(response.data.data || []);
      } catch (error: any) {
        console.error(
          "Error fetching subjects:",
          error.response?.data || error.message
        );
      }
    };

    if (type === "paper") {
      fetchSubjectTopicsByPaperId();
    } else if (type === "section") {
      fetchSubjectTopicsBySectionId();
    }
  }, [user]);

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <CustomHeader title="Quiz" />
      <ThemedView style={styles.container}>
        <ThemedText style={styles.heading}>{name}</ThemedText>
      </ThemedView>

      <ScrollView contentContainerStyle={styles.cardContainer}>
        {subjectTopics.length > 0 ? (
          subjectTopics.map((sub) => (
            <View key={sub._id}>
              <ThemedView key={sub._id} style={styles.card}>
                <ThemedText style={styles.subjectText}>{sub.name}</ThemedText>
                <ThemedView
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 10,
                    backgroundColor: "transparent",
                    marginTop: 12,
                  }}
                >
                  <Feather name="corner-down-right" size={24} color={colors.accent} />
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => {
                      router.push({
                        pathname: `/questions/subjectTopicQuestions/[name]/[subjectTopicId]`,
                        params: {
                          name: sub.name,
                          subjectTopicId: sub._id,
                        },
                      });
                    }}
                  >
                    <ThemedText style={styles.buttonText}>
                      Start Quiz
                    </ThemedText>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => {
                      router.push({
                        pathname: `/subTopics/[name]/[id]`,
                        params: {
                          name: name + " - " + sub.name,
                          id: sub._id,
                        },
                      });
                    }}
                  >
                    <ThemedText style={styles.buttonText}>
                      View Sub-Topics
                    </ThemedText>
                  </TouchableOpacity>
                </ThemedView>
              </ThemedView>
            </View>
          ))
        ) : (
          <ThemedText style={{ textAlign: "center", marginTop: 20 }}>
            No subject topics found.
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
    marginBottom: 0,
  },
  heading: {
    fontWeight: "900",
    fontSize: 18,
    color: "#333",
  },
  cardContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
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

export default SubjectTopicsPage;
