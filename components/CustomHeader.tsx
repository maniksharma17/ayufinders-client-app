import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSidebar } from "./SidebarContext";
import { useUserStore } from "@/store/user";

interface CustomHeaderProps {
  title: string;
}

const CustomHeader: React.FC<CustomHeaderProps> = ({ title }) => {
  const { openSidebar } = useSidebar();
  const [yearModal, setYearModal] = useState(false);
  const { user, setUser } = useUserStore();

  const updateYear = (year: number) => {
    if (user) {
      setUser({ ...user, year: year.toString() });
      setYearModal(false);
    }
  };

  return (
    <>
      <View style={styles.headerContainer}>
        <View style={styles.titleContainer}>
          <Image source={require("@/assets/images/logo.png")} style={{
            width: 30,
            height: 30
          }}/>
          <Text style={styles.headerTitle}>AyuFinders</Text>
        </View>

        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <TouchableOpacity
            onPress={() => setYearModal(true)}
            style={styles.yearBtn}
          >
            <Text style={styles.yearText}>Year {user?.year || 1}</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={openSidebar}>
            <Ionicons name="menu" size={22} color="#3f51b5" />
          </TouchableOpacity>
        </View>
      </View>

      <Modal visible={yearModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Select Year of Study</Text>

            <View style={styles.yearRow}>
              {[1, 2, 3].map((y) => (
                <TouchableOpacity
                  key={y}
                  onPress={() => updateYear(y)}
                  style={[
                    styles.yearButton,
                    user?.year === y.toString() && styles.yearButtonActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.yearButtonText,
                      user?.year === y.toString() && styles.yearButtonTextActive,
                    ]}
                  >
                    {y}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              onPress={() => setYearModal(false)}
              style={styles.cancelBtn}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    height: 55,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 5,
    borderBottomColor: "#E0E0E0",
    borderBottomWidth: 1,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#333",
    marginHorizontal: 3
  },
  yearBtn: {
    marginRight: 8,
    backgroundColor: "#e7eaff",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  yearText: {
    fontSize: 14,
    fontWeight: "900",
    color: "#3f51b5",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  yearRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    marginBottom: 20,
  },
  yearButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#3f51b5",
    backgroundColor: "#f0f3ff",
  },
  yearButtonActive: {
    backgroundColor: "#3f51b5",
  },
  yearButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#3f51b5",
  },
  yearButtonTextActive: {
    color: "#fff",
  },
  cancelBtn: {
    paddingVertical: 10,
  },
  cancelText: {
    color: "#888",
    fontSize: 14,
  },
});

export default CustomHeader;
