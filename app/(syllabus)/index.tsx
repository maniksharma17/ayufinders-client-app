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
  Text,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import axios from "axios";
import { colors } from "@/constants/theme";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const SubjectsScreen = () => {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [subjectData, setSubjectData] = useState<any>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const { user } = useUserStore();

  useEffect(() => {
    if (!user || !user.isLoggedIn) {
      router.replace("/(auth)");
    }
  }, [user]);

  useEffect(() => {
    const fetchTree = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${process.env.EXPO_PUBLIC_BASE_URL}/subject/tree/${expandedId}`,
          {
            headers: {
              Authorization: `Bearer ${user?.token}`,
            },
          }
        );
        const data = response.data;
        console.log(data);
        setSubjectData(data);
      } catch (error) {
        console.error("Error fetching subject tree:", error);
      } finally {
        setLoading(false);
      }
    };

    if (expandedId) fetchTree();
  }, [expandedId]);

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

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <CustomHeader title="Quiz" />
      <ThemedView style={styles.container}>
        <ThemedText style={styles.heading}>Subjects</ThemedText>
      </ThemedView>

      <ScrollView contentContainerStyle={styles.cardContainer}>
        {subjects.length > 0 ? (
          subjects.map((sub) => (
            <View key={sub._id}>
              <TouchableOpacity onPress={() => handleToggle(sub._id)}>
                <ThemedView style={styles.card}>
                  <ThemedText style={styles.subjectText}>{sub.name}</ThemedText>
                </ThemedView>
              </TouchableOpacity>

              {loading
                ? expandedId === sub._id && (
                    <ActivityIndicator style={{ marginVertical: 20 }} />
                  )
                : expandedId === sub._id && (
                    <View style={styles.expandedContent}>
                      {subjectData?.map((paper: any) => (
                        <View key={paper.id}>
                          {paper.sections.length > 0 ? (
                            <TouchableOpacity
                              style={{
                                alignSelf: "flex-start",
                                backgroundColor: colors.background,
                                borderWidth: 1,
                                borderColor: '#dedede',
                                paddingHorizontal: 12,
                                paddingVertical: 6,
                                borderRadius: 999,
                                marginTop: 10
                              }}
                            >
                              <Text style={styles.paperTitle}>
                                {paper.name}
                              </Text>
                            </TouchableOpacity>
                          ) : (<View style={{display: 'flex', flexDirection: 'row', gap: 20, alignItems: 'center'}}>
                            
                            <MaterialCommunityIcons name="arrow-right-bottom" size={24} color="#3f51b5" />
                            <TouchableOpacity
                              onPress={() => {
                                router.push({
                                  pathname: `/subjectTopics/[name]/[type]/[id]`,
                                  params: {
                                    type: "paper",
                                    id: paper.id,
                                    name: sub.name + " - " + paper.name,
                                  },
                                });
                              }}
                              style={{
                                alignSelf: "flex-start",
                                backgroundColor: colors.primary,
                                paddingHorizontal: 12,
                                paddingVertical: 6,
                                borderRadius: 999,
                                marginVertical: 8
                              }}
                            >
                              
                              <Text style={[styles.paperTitle, {color: '#fff'}]}>
                                {paper.name}
                              </Text>
                            </TouchableOpacity>
                            </View>
                          )}

                          {paper.sections.length > 0 && 
                          <View style={styles.topicContainer}>
                            {paper.sections.map((topic: any) => (
                              <TouchableOpacity
                                key={topic.id}
                                onPress={() =>
                                  router.push({
                                    pathname:
                                      `/subjectTopics/[name]/[type]/[id]` as any,
                                    params: {
                                      type: "section",
                                      id: topic.id,
                                      name:
                                        sub.name +
                                        " - " +
                                        paper.name +
                                        " - " +
                                        topic.name,
                                    },
                                  })
                                }
                                style={styles.topicBadgeWrapper}
                              >
                                <MaterialCommunityIcons name="arrow-right-bottom" size={24} color="#3f51b5" />
                                <View style={styles.topicBadge}>
                                  <Text style={styles.topicText}>
                                    {topic.name}
                                  </Text>
                                </View>
                              </TouchableOpacity>
                            ))}
                          </View>}
                        </View>
                      ))}
                    </View>
                  )}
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
  expandedContent: {
    backgroundColor: "#f9f9f9",
    borderWidth: 1,
    borderColor: "#dedede",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  startButton: {
    backgroundColor: "#4A90E2",
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },

  paperTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#000",
  },

  topicContainer: {
    flexDirection: "column",
    flexWrap: "wrap",
    gap: 8,
    marginLeft: 20,
    marginVertical: 16,
  },

  topicBadgeWrapper: {
    marginRight: 8,
    marginBottom: 8,
    display: "flex",
    flexDirection: "row",
    gap: 20,
    alignItems: 'center'
  },

  topicBadge: {
    backgroundColor: "#3f51b5",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },

  topicText: {
    fontSize: 14,
    fontWeight: "900",
    color: "#fff",
    textTransform: "capitalize",
  },
});

export default SubjectsScreen;
