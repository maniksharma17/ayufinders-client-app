import React, { useEffect } from "react";
import { View, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { useRouter } from "expo-router";
import { useUserStore } from "@/store/user";
import { ThemedText } from "@/components/ThemedText";
import CustomHeader from "@/components/CustomHeader";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AccountScreen() {
  const router = useRouter();
  const { user, setUser } = useUserStore();

  useEffect(() => {
    if (!user?.isLoggedIn) router.replace("/");
  }, []);

  const logoutHandler = () => {
    setUser({
      name: null,
      email: null,
      _id: null,
      isLoggedIn: false,
      token: null,
    });
    router.push("/");
  };

  const InfoRow = ({ icon, label, value }: { icon: any; label: string; value: string }) => (
    <View style={styles.row}>
      <Ionicons name={icon} size={20} color="#555" />
      <View style={{ marginLeft: 12 }}>
        <ThemedText style={styles.label}>{label}</ThemedText>
        <ThemedText style={styles.value}>{value}</ThemedText>
      </View>
    </View>
  );

  const LinkRow = ({ icon, label, onPress }: { icon: any; label: string; onPress?: () => void }) => (
    <TouchableOpacity onPress={onPress} style={styles.row}>
      <Ionicons name={icon} size={20} color="#555" />
      <ThemedText style={[styles.label, { marginLeft: 12 }]}>{label}</ThemedText>
    </TouchableOpacity>
  );

  return (
  <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
    
    <View style={{flex: 1}}>
      <CustomHeader title=""/>
    
    <ScrollView
      style={styles.container}
    >
      <View>
        <ThemedText style={styles.section}>Account</ThemedText>

        <View style={styles.card}>
          <InfoRow icon="person-outline" label="Name" value={user?.name as string} />
          <InfoRow icon="mail-outline" label="Email" value={user?.email as string} />
          <InfoRow icon="star-outline" label="Subscription" value="Paid" />
        </View>

        <ThemedText style={styles.section}>About</ThemedText>

        <View style={styles.card}>
          <LinkRow icon="help-circle-outline" label="Help Center" />
          <LinkRow icon="reader-outline" label="Terms of Use" />
          <LinkRow icon="shield-checkmark-outline" label="Privacy Policy" />
          <LinkRow icon="document-outline" label="Licenses" />
        </View>

        <TouchableOpacity onPress={logoutHandler} style={styles.logoutBtn}>
          <Feather name="log-out" size={20} color="#c62828" />
          <ThemedText style={styles.logoutText}>Sign Out</ThemedText>
        </TouchableOpacity>
      </View>
      </ScrollView>
    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    backgroundColor: "#fff",
    flex: 1,
  },
  section: {
    fontSize: 18,
    fontWeight: "900",
    marginTop: 20,
    marginBottom: 10,
    color: "#333",
  },
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#eee"
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#555",
  },
  value: {
    fontSize: 16,
    fontWeight: "500",
    color: "#222",
  },
  headerImage: {
    color: "#bbb",
    position: "absolute",
    bottom: -30,
    left: -20,
  },
  logoutBtn: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff0f0",
    borderRadius: 10,
    padding: 12,
    borderColor: "#ffc9c9",
    borderWidth: 1,
  },
  logoutText: {
    marginLeft: 12,
    color: "#c62828",
    fontWeight: "600",
    fontSize: 15,
  },
});
