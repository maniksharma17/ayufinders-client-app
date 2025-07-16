import React, { useEffect, useState } from "react";
import {
  Dimensions,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";

import CustomHeader from "@/components/CustomHeader";
import { useUserStore } from "@/store/user";
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  const router = useRouter();
  const { user } = useUserStore();

  useEffect(()=>{
    if (!user || !user.isLoggedIn) {
      router.replace("/(auth)");
    }
  }, [user])

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
    <View style={[styles.container, { backgroundColor: "#ffffff" }]}>
      <CustomHeader title={"Home"} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Featured Content Sections */}
        <Text style={[styles.sectionTitle]}>Suggested MCQs</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={true}
          style={styles.featuredContainer}
        >
          {[...Array(5)].map((_, i) => (
            <View
              key={i}
              style={[styles.featuredSlide, { backgroundColor: "#ddd" }]}
            >
              <Text style={{ color: "#000" }}>Slide {i + 1}</Text>
            </View>
          ))}
        </ScrollView>
        

        {/* Search Section */}
        <Text style={[styles.sectionTitle, { marginBottom: 4 }]}>
          What are you looking for?
        </Text>
        <View style={[styles.gridContainer, { marginBottom: 10 }]}>
          {[
            {
              title: "Book-wise MCQs",
              icon: <MaterialCommunityIcons name="book-open-page-variant" size={24} color="#fff" />,
              color: "#1955cf",
              route: "(books)",
            },
            {
              title: "Topic-wise MCQs",
              icon: <FontAwesome name="file-text-o" size={24} color="#fff" />,
              color: "#e6821e",
              route: "(syllabus)",
            },
            {
              title: "Previous Year Papers",
              icon: <MaterialIcons name="edit-document" size={24} color="#fff" />,
              color: "#30b309",
              route: "(pyqs)",
            },
            {
              title: "Subject-wise MCQs",
              icon: <Entypo name="list" size={24} color="#fff" />,
              color: "#922ac9",
              route: "(quiz)",
            },
          ].map((item, index) => (
            <TouchableOpacity
              onPress={() => router.push(`/${item.route}` as any)}
              key={index}
              style={[styles.card, { backgroundColor: item.color }]}
            >
              {item.icon}
              <Text style={styles.cardText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <Text style={[styles.sectionTitle, {marginBottom: 4}]}>Quick Access</Text>
        <View style={[styles.quickAccessGridContainer, { marginBottom: 10 }]}>
          {[
            {
              title: "Updates",
              icon: <MaterialIcons name="tips-and-updates" size={24} color="#3f51b5" />,
              color: "#3f51b5",
            },
            {
              title: "Test Series",
              icon: <FontAwesome5 name="clipboard-list" size={24} color="#3f51b5" />,
              color: "#3f51b5",
            },
            {
              title: "Word Finder",
              icon: <MaterialCommunityIcons name="text-box-search" size={24} color="#3f51b5" />,
              color: "#3f51b5",
            },
            {
              title: "Case Studies",
              icon: <MaterialCommunityIcons name="book-open" size={24} color="#3f51b5" />,
              color: "#3f51b5",
            },
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.quickAccessCard,
              ]}
            >
              {item.icon}
              <Text style={styles.quickAccessCardText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Announcements Section */}
        <View>
          <Text style={[styles.sectionTitle, { marginBottom: 6 }]}>
            📢 Announcements
          </Text>
          <View style={styles.announcementBox}>
            <Text style={styles.announcementText}>Stay tuned for updates!</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContainer: { padding: 16, paddingBottom: 20, backgroundColor: "white" },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  profileContainer: { flexDirection: "row", alignItems: "center", gap: 10 },
  userName: { fontSize: 18, fontWeight: "bold" },
  userDetails: { fontSize: 14 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 900,
    marginTop: 8,
    color: "#595858",
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  quickAccessGridContainer: {
    display: "flex",
    flexWrap: "wrap",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  card: {
    width: "48.5%",
    padding: 20,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 4,
  },
  quickAccessCard: {
    width: "48%",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 4,
    backgroundColor: "#fafafa",
    borderLeftWidth: 1,
    borderLeftColor: "#d5d5d5",
    borderTopColor: "#d5d5d5",
    borderTopWidth: 0.5,
    borderBottomColor: "#d5d5d5",
    borderBottomWidth: 0.5,
    borderRightColor: "#d5d5d5",
    borderRightWidth: 0.5,
    elevation: 0.5
  },
  cardText: { color: "#fff", fontWeight: "900", marginTop: 8 },
  quickAccessCardText: { color: "#000", fontWeight: "900", marginTop: 8 },
  featuredContainer: { flexDirection: "row", marginVertical: 10 },
  featuredSlide: {
    width: 250,
    height: 200,
    marginRight: 5,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    padding: 20,
  },
  announcementBox: {
    backgroundColor: "#fdecea",
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#d9534f",
  },
  announcementText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "700",
  },
});

export default HomeScreen;
