import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Linking,
  ActivityIndicator,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useUserStore } from "@/store/user";
import axios from "axios";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import CustomHeader from "@/components/CustomHeader";
import { Picker } from "@react-native-picker/picker";

interface Option {
  text: string;
}

interface Reference {
  title?: string;
  link?: string;
}

interface Question {
  text: string;
  textHindi?: string;
  options: Option[];
  optionsHindi?: Option[];
  correctOption: number;
  explanation?: string;
  explanationHindi?: string;
  reference?: Reference;
  referenceHindi?: Reference;
}

export default function QuizPage() {
  const { user } = useUserStore();
  const router = useRouter();
  const { subjectId } = useLocalSearchParams();
  const scrollRef = useRef<ScrollView>(null);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>([]);
  const [score, setScore] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [goToModal, setGoToModal] = useState<boolean>(false);
  const [bookmarked, setBookmarked] = useState<boolean[]>([]);

  const [page, setPage] = useState<number>(1);
  const [totalQuestions, setTotalQuestions] = useState<number>(0);

  const [subjectName, setSubjectName] = useState<string>("");

  useEffect(() => {
    if (subjectId) {
      const fetchSubjectName = async () => {
        try {
          const res = await axios.get(
            `${process.env.EXPO_PUBLIC_BASE_URL}/subject/id/${subjectId}`,
            {
              headers: { Authorization: `Bearer ${user?.token}` },
            }
          );
          setSubjectName(res.data.data.name);
        } catch (err) {
          console.error("Error fetching subject name:", err);
        }
      };
      fetchSubjectName();
    }
  }, [subjectId]);

  useEffect(() => {
    if (!user?.isLoggedIn) router.replace("/(auth)");
    const fetch = async () => {
      try {
        const res = await axios.get(
          `${process.env.EXPO_PUBLIC_BASE_URL}/question/${subjectId}?page=${page}`,
          {
            headers: { Authorization: `Bearer ${user?.token}` },
          }
        );
        const data = res.data.data;
        setTotalQuestions(res.data.totalQuestions);
        setQuestions(data);
        setSelectedAnswers(Array(data.length).fill(null));
        setBookmarked(Array(data.length).fill(false));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [subjectId, user, page, router]);

  const handleSelect = (questionIdx: number, selectedIdx: number) => {
    if (selectedAnswers[questionIdx] !== null) return;
    const updated = [...selectedAnswers];
    updated[questionIdx] = selectedIdx;
    setSelectedAnswers(updated);
    const selectedIndex = selectedIdx + 1;
    if (selectedIndex === questions[questionIdx].correctOption) {
      setScore((prev) => prev + 1);
    }
  };

  const toggleBookmark = (index: number) => {
    const updated = [...bookmarked];
    updated[index] = !updated[index];
    setBookmarked(updated);
  };

  const handleRetry = () => {
    setSelectedAnswers(Array(questions.length).fill(null));
    setScore(0);
    setCurrentIndex(0);
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#3f51b5" />
        <Text>Loading...</Text>
      </View>
    );
  }

  if (questions.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.noDataText}>
          No questions found for this subject.
        </Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.button}>
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const q = questions[currentIndex];
  const selected = selectedAnswers[currentIndex];

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <CustomHeader title={`Quiz - ${q.text}`} />

      <View style={{ backgroundColor: "#f5f5f5", padding: 16 }}>
        <View
          style={{
            marginBottom: 10,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottomColor: "#ddd",
          }}
        >
          <Text style={styles.subjectNameHeading}>{subjectName || "Quiz"}</Text>
        </View>
        <Text style={styles.progress}>
          Question {currentIndex + 1} / {questions.length}
        </Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${((currentIndex + 1) / questions.length) * 100}%` },
            ]}
          />
        </View>
        <PaginationButton
          page={page}
          setPage={setPage}
          totalQuestions={totalQuestions}
          setCurrentIndex={setCurrentIndex}
        />
      </View>

      <View style={styles.container}>
        <ScrollView ref={scrollRef} contentContainerStyle={styles.scroll}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.question}>{q.text}</Text>
              {q.textHindi && (
                <Text style={styles.questionHindi}>{q.textHindi}</Text>
              )}
            </View>
          </View>

          <View style={{ marginTop: 10 }}>
            {q.options.map((opt, idx) => {
              const isSelected = selected === idx;
              const isCorrect = idx + 1 === q.correctOption;
              const isWrong = isSelected && !isCorrect;

              return (
                <TouchableOpacity
                  key={idx}
                  onPress={() => handleSelect(currentIndex, idx)}
                  style={[
                    styles.option,
                    isSelected && styles.selected,
                    selected !== null && isCorrect && styles.correct,
                    selected !== null && isWrong && styles.incorrect,
                  ]}
                  disabled={selected !== null}
                >
                  <Text style={styles.optionText}>{opt.text}</Text>
                  {q.optionsHindi?.[idx]?.text && (
                    <Text style={styles.optionHindi}>
                      {q.optionsHindi[idx].text}
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          {selected !== null && (
            <View>
              {(q.explanation || q.explanationHindi) && (
                <View style={styles.explanation}>
                  <View>
                    <Text style={styles.explanationHeadingText}>Solution</Text>
                  </View>
                  <View>
                    <Text style={{ marginVertical: 10 }}>{q.explanation}</Text>
                  </View>
                  {q.explanationHindi && (
                <Text style={styles.explanation}>{q.explanationHindi}</Text>
              )}
                </View>
              )}
              

              {(q.reference?.title || q.referenceHindi?.title) && (
                <View style={styles.reference}>
                  <View>
                    <Text style={styles.referenceHeadingText}>Reference</Text>
                  </View>
                  <View><Text style={{ marginVertical: 10 }}>{q.reference?.title}</Text></View> 
                  {q.referenceHindi?.title && <View><Text>{q.referenceHindi?.title}</Text></View>}
                  {(q.reference?.link || q.referenceHindi?.link) && (
                    <Text
                      style={styles.link}
                      onPress={() =>
                        Linking.openURL(
                          q.reference?.link || q.referenceHindi?.link || ""
                        )
                      }
                    >
                      {"\n"}
                      {q.reference?.link || q.referenceHindi?.link}
                    </Text>
                  )}
                </View>
              )}
            </View>
          )}
        </ScrollView>

        <Modal visible={goToModal} transparent animationType="slide">
          <View style={styles.modalBg}>
            <View style={styles.modalBox}>
              <Text
                style={{
                  fontWeight: "900",
                  fontSize: 16,
                  color: "#fff",
                  textAlign: "center",
                }}
              >
                Go To Question
              </Text>
              <ScrollView
                style={{
                  maxHeight: 500,
                  marginTop: 10,
                  borderTopColor: "#ddd",
                  borderTopWidth: 1,
                  backgroundColor: "#fff",
                }}
              >
                {questions.map((_, i) => (
                  <TouchableOpacity
                    style={{
                      borderBottomWidth: 0.5,
                      borderBottomColor: "#ccc",
                    }}
                    key={i}
                    onPress={() => {
                      setCurrentIndex(i);
                      setGoToModal(false);
                    }}
                  >
                    <Text
                      style={{
                        padding: 8,
                        fontSize: 16,
                        color: i === currentIndex ? "#3f51b5" : "#333",
                      }}
                    >
                      <Text style={{ fontWeight: "bold" }}>Q{i + 1}. </Text>
                      {questions[i].text}{" "}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              <TouchableOpacity
                onPress={() => setGoToModal(false)}
                style={styles.modalClose}
              >
                <MaterialIcons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>

      <View style={styles.footer}>
        <View style={styles.scoreTextContainer}>
          <Text style={styles.footerScore}>
            Score: {score} / {questions.length}
          </Text>
        </View>

        <View style={styles.footerRow}>
          <FooterButton
            icon="arrow-back"
            disabled={currentIndex === 0}
            onPress={() => setCurrentIndex(Math.max(currentIndex - 1, 0))}
          />
          <FooterButton icon="list" onPress={() => setGoToModal(true)} />
          <FooterButton
            icon="arrow-forward"
            disabled={currentIndex === questions.length - 1}
            onPress={() =>
              setCurrentIndex(Math.min(currentIndex + 1, questions.length - 1))
            }
          />
          <FooterButton icon="refresh" onPress={handleRetry} />
          <FooterButton icon="home" onPress={() => router.replace("/")} />
          <TouchableOpacity onPress={() => toggleBookmark(currentIndex)}>
            <MaterialIcons
              name={bookmarked[currentIndex] ? "bookmark" : "bookmark-outline"}
              size={28}
              color="#3f51b5"
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const PaginationButton = ({
  page,
  setPage,
  totalQuestions,
  setCurrentIndex,
}: {
  page: number;
  setPage: (x: number) => void;
  totalQuestions: number;
  setCurrentIndex: (x: number) => void;
}) => {
  const totalPages = Math.ceil(totalQuestions / 100);

  useEffect(() => {
    setCurrentIndex(0);
  }, [page]);

  return (
    <View
      style={{
        marginTop: 10,
        width: 160,
        flexDirection: "row",
        alignContent: "flex-end",
      }}
    >
      <View
        style={{
          borderRadius: 999,
          borderWidth: 1,
          borderColor: "#ccc",
          overflow: "hidden",
          backgroundColor: "#fff",
          height: 40,
          justifyContent: "center",
          width: "100%",
        }}
      >
        <Picker
          selectedValue={page}
          onValueChange={(value) => {
            setPage(Number(value));
          }}
          style={{
            height: 60,
            color: "#000", // Make sure text is visible
          }}
          dropdownIconColor="indigo"
        >
          {Array.from({ length: totalPages }, (_, i) => (
            <Picker.Item key={i} label={`Section ${i + 1}`} value={i + 1} />
          ))}
        </Picker>
      </View>
    </View>
  );
};

const FooterButton = ({
  icon,
  onPress,
  disabled = false,
}: {
  icon: keyof typeof MaterialIcons.glyphMap;
  onPress: () => void;
  disabled?: boolean;
}) => (
  <TouchableOpacity
    onPress={onPress}
    disabled={disabled}
    style={[styles.footerBtn, disabled && { opacity: 0.4 }]}
  >
    <MaterialIcons name={icon} size={20} color="#fff" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  scroll: { paddingBottom: 0 },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  noDataText: { fontSize: 16, marginBottom: 10 },
  question: { fontSize: 17, fontWeight: "bold", marginBottom: 6 },
  questionHindi: { fontSize: 16, color: "#666", marginBottom: 10 },
  option: {
    backgroundColor: "#f2f2f2",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  optionText: { fontSize: 15 },
  optionHindi: { fontSize: 14, color: "#555" },
  selected: { backgroundColor: "#e0eaff", borderColor: "#3f51b5" },
  correct: { backgroundColor: "#c8f7c5", borderColor: "#388e3c" },
  incorrect: { backgroundColor: "#ffcdd2", borderColor: "#d32f2f" },
  explanation: {
    marginTop: 8,
    color: "#444",
    fontSize: 15,
    marginBottom: 10,
    backgroundColor: "#dbf7d7",
    padding: 10,
    borderRadius: 0,
  },
  
  explanationHeadingText: { fontWeight: "900", fontSize: 16 },
  reference: { 
    marginTop: 6, 
    fontSize: 16, 
    fontWeight: "bold",
    backgroundColor: "#c5cffa",
    padding: 10,
  },
  
  referenceHeadingText: { fontWeight: "900", fontSize: 16 },
  link: { color: "#3f51b5", textDecorationLine: "underline" },
  progress: { fontSize: 14, marginBottom: 6 },
  progressBar: {
    height: 8,
    backgroundColor: "#fff",
    borderRadius: 5,
    marginBottom: 10,
  },
  progressFill: { height: "100%", backgroundColor: "#3f51b5", borderRadius: 5 },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    paddingHorizontal: 10,
  },
  subjectNameHeading: {
    fontSize: 20,
    fontWeight: "900",
    color: "#333",
  },
  modalBg: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  modalBox: {
    width: "90%",
    backgroundColor: "#3f51b5",
    borderRadius: 10,
    paddingVertical: 20,
  },
  modalClose: { position: "absolute", top: 10, right: 10 },
  button: {
    backgroundColor: "#3f51b5",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    minWidth: 60,
  },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 15 },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingTop: 8,
    paddingBottom: 20,
    backgroundColor: "#f5f5f5",
    marginTop: 10,
  },

  footerRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 10,
    marginBottom: 10,
  },

  footerBtn: {
    backgroundColor: "#3f51b5",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    width: 50,
    height: 50,
  },

  footerScore: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  scoreTextContainer: {
    backgroundColor: "#e0e0e0",
    marginVertical: 20,
    padding: 10,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: "gray",
    width: 150,
    margin: "auto",
  },
});
