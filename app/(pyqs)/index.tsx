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
  Touchable,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useRecoilValue, useRecoilValueLoadable } from "recoil";
import { router } from "expo-router";
import { colors } from "@/constants/theme";

const QuizHomePage = () => {
  const [subjects, setSubjects] = useState<any[]>([]);
  const { user } = useUserStore();

  useEffect(() => {
    if (!user || !user.isLoggedIn) {
      router.replace("/(auth)");
    }
  }, [user]);

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        if (!user || !user.token) {
          console.warn("User not found in Recoil.");
          return;
        }

        const response = await axiosInstance.get(
          `/subject/${user.year ?? "1"}`,
          {
            headers: { Authorization: `Bearer ${user.token}` },
          }
        );

        setSubjects(response.data.data || []);
      } catch (error: any) {
        console.error(
          "Error fetching subjects:",
          error.response?.data || error.message
        );
      }
    };

    fetchSubjects();
  }, [user]);

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <CustomHeader title="Quiz" />
      <ThemedView style={styles.container}>
        <ThemedText style={styles.heading}>Subjects</ThemedText>
      </ThemedView>

      <ScrollView contentContainerStyle={styles.cardContainer}>
        {subjects.length > 0 ? (
          subjects.map((sub) => (
            <TouchableOpacity
              key={sub._id}
              onPress={() => {
                router.push({
                  pathname: `/(pyqs)/papers/[name]/[id]`,
                  params: {
                    id: sub._id,
                    name: sub.name 
                  },
                });
              }}
            >
              <ThemedView key={sub._id} style={styles.card}>
                <ThemedText style={styles.subjectText}>{sub.name}</ThemedText>
              </ThemedView>
            </TouchableOpacity>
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
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: colors.accent,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 1,
    borderTopWidth: 0.5,
    borderRightWidth: 0.5,
    borderBottomWidth: 0.5,
    borderTopColor: "#dedede",
    borderBottomColor: "#dedede",
    borderRightColor: "#dedede",
  },
  subjectText: {
    fontSize: 16,
    fontWeight: "900",
    color: "#333",
  },
});

export default QuizHomePage;
