import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSidebar } from "./SidebarContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { User } from "@/types";
import { useRouter } from "expo-router";
import { useUserStore } from "@/store/user";

const { width } = Dimensions.get("window");

const Sidebar: React.FC = () => {
  const { isSidebarOpen, closeSidebar } = useSidebar();
  const translateX = React.useRef(new Animated.Value(-width * 0.7)).current;
  
  const [isVisible, setIsVisible] = useState(false); 
  const router = useRouter()
  const {user, setUser} = useUserStore();

  const handleSignout = async () => {
    setUser({
      name: "",
      email: "",
      _id: "",
      isLoggedIn: false,
      token: "",
    } as User);
    await AsyncStorage.removeItem("user")
    closeSidebar()
    router.replace("/(auth)")
  }

  useEffect(() => {
    if (isSidebarOpen) {
      setIsVisible(true); // Show sidebar before animating
    }

    Animated.timing(translateX, {
      toValue: isSidebarOpen ? 0 : -width * 0.7,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      if (!isSidebarOpen) {
        setIsVisible(false); // Hide sidebar after closing animation
      }
    });
  }, [isSidebarOpen]);

  const menuItems = [
    { name: "Home", icon: "home-outline" },
    { name: "Exams", icon: "book-outline" },
    { name: "Downloads", icon: "download-outline" },
    { name: "Join Us", icon: "star-outline" },
  ];
  
  const otherLinks = [
    { name: "Help Center", icon: "help-circle-outline" },
    { name: "Terms of Use", icon: "document-text-outline" },
    { name: "Privacy Policy", icon: "lock-closed-outline" },
    { name: "Licenses", icon: "clipboard-outline" },
  ];

  if (!isVisible) return null; 

  return (
    <>
      <TouchableOpacity style={styles.overlay} onPress={closeSidebar} />
      <Animated.View style={[styles.sidebar, { transform: [{ translateX }] }]}>
        

        {/* User Profile */}
        <View style={styles.profileContainer}>
          <Ionicons name="person-circle" size={60} color="#3f51b5" />
          <Text style={styles.userName}>{(user)?.name || "Guest"}</Text>
          
          
        </View>

        {/* Menu Items */}
      {menuItems.map((item, index) => (
        <TouchableOpacity key={index} style={styles.menuItem} onPress={closeSidebar}>
          <Ionicons name={item.icon as any} size={22} color="#3f51b5" />
          <Text style={styles.menuText}>{item.name}</Text>
        </TouchableOpacity>
      ))}

      {/* Other Links */}
      {otherLinks.map((item, index) => (
        <TouchableOpacity key={index} style={styles.menuItem} onPress={closeSidebar}>
          <Ionicons name={item.icon as any} size={22} color="gray" />
          <Text style={styles.menuText}>{item.name}</Text>
        </TouchableOpacity>
      ))}

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignout}>
          <Ionicons name="log-out-outline" size={22} color="#e63946" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "transparent",
  },
  sidebar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: width * 0.7,
    backgroundColor: "#fff",
    paddingVertical: 80,
    paddingHorizontal: 20,
    elevation: 2,
    
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 15,
  },
  profileContainer: {
    marginBottom: 20,
    
  },
  userName: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 8,
    color: "#333",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  menuText: {
    fontSize: 18,
    marginLeft: 10,
    color: "#333",
  },
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    bottom: 30,
    left: 30,
    right: 30,
    paddingVertical: 8,
  },
  signOutText: {
    fontSize: 15,
    color: "#e63946",
    marginLeft: 8,
    fontWeight: "bold",
  },
  progressContainer: {
    display: "flex",
    flexDirection: "row",
    gap: 2,
    alignItems: "center",
    marginTop: 10,
  },
  progressStyle: {
    fontSize: 16,
    color: "#3f51b5",
    fontWeight: "bold",
  }
});

export default Sidebar;
