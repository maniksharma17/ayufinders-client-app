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
import { router, useLocalSearchParams } from "expo-router";
import { colors } from "@/constants/theme";
import { CornerDownRight } from "lucide-react-native";

const QuizHomePage = () => {
  const [subjects, setSubjects] = useState<any[]>([]);
  const { user } = useUserStore();
  const { id, name } = useLocalSearchParams();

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

        const response = await axiosInstance.get(`/bookSections/book/${id}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });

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
        <ThemedText style={styles.heading}>{name} </ThemedText>
      </ThemedView>

      <ScrollView contentContainerStyle={styles.cardContainer}>
        {subjects.length > 0 ? (
          subjects.map((sub) => (
            <TouchableOpacity
              key={sub._id}
              onPress={() => {
                router.push(`/(quiz)/data/${sub._id}`);
              }}
            >
              <ThemedView key={sub._id} style={styles.card}>
                <View>
                  <ThemedText style={styles.subjectText}>
                    {sub.nameEng}
                  </ThemedText>
                  {sub.nameHindi && (
                    <ThemedText style={styles.subjectTextSecondary}>
                      {sub.nameHindi}
                    </ThemedText>
                  )}
                </View>

                <View>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => {
                      router.push({
                        pathname: `/questions/section/[name]/[id]`,
                        params: {
                          name: sub.nameEng,
                          id: sub._id,
                        },
                      });
                    }}
                  >
                    <ThemedText style={styles.buttonText}>
                      Start Quiz
                    </ThemedText>
                  </TouchableOpacity>
                </View>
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
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
  subjectTextSecondary: {
    fontSize: 16,
    fontWeight: "400",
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

export default QuizHomePage;
