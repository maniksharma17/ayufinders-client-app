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
  Image,
  Modal,
  Pressable,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { colors } from "@/constants/theme";
import DropDownPicker from "react-native-dropdown-picker";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const years = ["2020", "2021", "2022", "2023", "2024", "2025"];

const QuestionPapersPage = () => {
  const [questionPapers, setQuestionPapers] = useState<any[]>([]);
  const [universities, setUniversities] = useState<any[]>([]);
  const [uniOptions, setUniOptions] = useState<any[]>([]);

  const [selectedYear, setSelectedYear] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedUniversity, setSelectedUniversity] = useState(null);

  const [openYearDropdown, setOpenYearDropdown] = useState(false);
  const [openMonthDropdown, setOpenMonthDropdown] = useState(false);


  const [modalVisible, setModalVisible] = useState(false);
  const [openUniDropdown, setOpenUniDropdown] = useState(false);

  const { user } = useUserStore();
  const { name, id } = useLocalSearchParams();

  useEffect(() => {
    if (!user || !user.isLoggedIn) router.replace("/(auth)");
  }, [user]);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.token) return;
      try {
        const [papersRes, unisRes] = await Promise.all([
          axiosInstance.get(`/questionPaper/${id}`, {
            headers: { Authorization: `Bearer ${user.token}` },
          }),
          axiosInstance.get(`/universities`, {
            headers: { Authorization: `Bearer ${user.token}` },
          }),
        ]);
        setQuestionPapers(papersRes.data.data || []);
        setUniversities(unisRes.data.universities || []);
        setUniOptions(
          unisRes.data.universities.map((u: any) => ({
            label: u.name,
            value: u._id,
          }))
        );
      } catch (err: any) {
        console.error(err.response?.data || err.message);
      }
    };
    fetchData();
  }, [user]);

  const filteredPapers = questionPapers.filter((paper) => {
    return (
      (selectedYear === "" || paper.year === selectedYear) &&
      (selectedMonth === "" || paper.month === selectedMonth) &&
      (selectedUniversity === null ||
        paper.university?._id === selectedUniversity)
    );
  });

  return (
    <View style={styles.screen}>
      <CustomHeader title="Question Papers" />
      <ThemedView style={styles.header}>
        <View style={styles.headerRow}>
          <ThemedText style={styles.heading}>{name}</ThemedText>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setModalVisible(true)}
          >
            <ThemedText style={styles.filterButtonText}>Filter</ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>

      <ScrollView contentContainerStyle={styles.cardContainer}>
        {filteredPapers.length > 0 ? (
          filteredPapers.map((paper) => (
            <ThemedView key={paper._id} style={styles.card}>
              {paper.thumbnailUrl && (
                <Image
                  source={{ uri: paper.thumbnailUrl }}
                  style={styles.thumbnail}
                  resizeMode="cover"
                />
              )}
              <View style={{ flex: 1 }}>
                <ThemedText style={styles.paperName}>{paper.name}</ThemedText>
                <ThemedText style={styles.metaText}>
                  {paper.month} {paper.year} • {paper.university?.name || ""}
                </ThemedText>
              </View>
              <TouchableOpacity
                style={styles.viewButton}
                onPress={() =>
                  router.push({
                    pathname: "/(pyqs)/pdf/[url]",
                    params: { url: paper.url },
                  })
                }
              >
                <ThemedText style={styles.viewButtonText}>View</ThemedText>
              </TouchableOpacity>
            </ThemedView>
          ))
        ) : (
          <ThemedText style={styles.noData}>
            No question papers found.
          </ThemedText>
        )}
      </ScrollView>

      {/* Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ThemedText style={styles.modalTitle}>
              Filter Question Papers
            </ThemedText>

            {/* Year Dropdown */}
            <ThemedText style={styles.label}>Year</ThemedText>
            <DropDownPicker
              open={openYearDropdown}
              value={selectedYear}
              items={years.map((y) => ({ label: y, value: y }))}
              setOpen={setOpenYearDropdown}
              setValue={setSelectedYear}
              setItems={() => {}}
              placeholder="All Years"
              style={styles.dropdown}
              dropDownContainerStyle={styles.dropdownContainer}
              zIndex={3000}
            />

            {/* Month Dropdown */}
            <ThemedText style={styles.label}>Month</ThemedText>
            <DropDownPicker
              open={openMonthDropdown}
              value={selectedMonth}
              items={months.map((m) => ({ label: m, value: m }))}
              setOpen={setOpenMonthDropdown}
              setValue={setSelectedMonth}
              setItems={() => {}}
              placeholder="All Months"
              style={styles.dropdown}
              dropDownContainerStyle={styles.dropdownContainer}
              zIndex={2000}
            />

            {/* University Dropdown */}
            <ThemedText style={styles.label}>University</ThemedText>
            <DropDownPicker
              maxHeight={400}
              open={openUniDropdown}
              value={selectedUniversity}
              items={uniOptions}
              setOpen={setOpenUniDropdown}
              setValue={setSelectedUniversity}
              setItems={setUniOptions}
              placeholder="All Universities"
              searchable={true}
              searchPlaceholder="Search university..."
              style={styles.dropdown}
              dropDownContainerStyle={styles.dropdownContainer}
              zIndex={1000}
            />

            {/* Buttons */}
            <View style={styles.buttonRow}>
              <Pressable
                style={[styles.controlButton, styles.clearButton]}
                onPress={() => {
                  setSelectedYear("");
                  setSelectedMonth("");
                  setSelectedUniversity(null);
                  setModalVisible(false);
                }}
              >
                <ThemedText style={styles.clearButtonText}>Clear</ThemedText>
              </Pressable>

              <Pressable
                style={[styles.controlButton, styles.applyButton]}
                onPress={() => setModalVisible(false)}
              >
                <ThemedText style={styles.applyButtonText}>Apply</ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff" },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: "#f5f5f5",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heading: {
    fontWeight: "900",
    fontSize: 20,
    color: "#333",
  },
  filterButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  filterButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  cardContainer: {
    padding: 16,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderColor: "#ddd",
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 6,
  },
  paperName: {
    fontSize: 16,
    fontWeight: "900",
    color: "#333",
  },
  metaText: {
    fontSize: 12,
    color: "#555",
  },
  viewButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  viewButtonText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 14,
  },
  noData: {
    textAlign: "center",
    marginTop: 20,
    color: "#777",
  },

  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    marginBottom: 12,
    overflow: "hidden",
  },
  picker: {
    height: 48,
    color: "#333",
    paddingHorizontal: 12,
  },

  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    zIndex: 100
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#333",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 12,
    color: "#444",
  },
  dropdown: {
    borderRadius: 12,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    height: 48,
    marginBottom: 8,
    paddingHorizontal: 10,
    zIndex: 990
  },
  dropdownContainer: {
    borderColor: "#ccc",
    borderRadius: 12,
    marginBottom: 10,
    zIndex: 999,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    gap: 12,
  },
  controlButton: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  applyButton: {
    backgroundColor: colors.primary,
  },
  applyButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  clearButton: {
    backgroundColor: "#eee",
  },
  clearButtonText: {
    color: "#444",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default QuestionPapersPage;
