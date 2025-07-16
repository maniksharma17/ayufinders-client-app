import {
  StyleSheet,
  View,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useEffect, useState } from "react";
import axios from "axios";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useUserStore } from "@/store/user";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/ThemedText";
import { ThemedInputBox } from "@/components/ThemedInputBox";
import { ThemedButton } from "@/components/ThemedButton";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { User } from "@/types";

export default function SignUpScreen() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { user, setUser } = useUserStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSignup = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.EXPO_PUBLIC_BASE_URL}/user/signup`,
        {
          name,
          email,
          password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = response.data;
      console.log(data);
      if (!data.user) {
        setMessage(data.message || "Signup failed. Please try again.");
        return;
      }

      const userData: User = {
        name: data.user.name,
        email: data.user.email,
        _id: data.user._id,
        isLoggedIn: true,
        token: data.token,
      };

      setUser(userData);
      await AsyncStorage.setItem("user", JSON.stringify(userData));
      router.replace("/(tabs)/home");
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        console.log("Axios error:", error.message);
      } else {
        console.log("Unexpected error:", error);
      }
      setMessage(
        "Signup failed. Please check your network connection and try again."
      );
    } finally {
      setIsLoading(false);
      setEmail("");
      setPassword("");
      setName("");
    }
  };

  useEffect(() => {
    if (isMounted && user?.isLoggedIn) {
      console.log("User already logged in, navigating...");
      router.replace("/(tabs)/home");
    }
  }, [user, isMounted]);

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View style={styles.container}>
          <View style={styles.logoContainer}>
            <Image
              source={require("@/assets/images/logo.png")}
              style={{ width: 60, height: 60 }}
            />
          </View>

          <View>
            <ThemedText style={styles.companyName}>AyuFinders</ThemedText>
          </View>

          <ThemedText style={styles.heading}>Register</ThemedText>

          <View style={styles.formContainer}>
            <ThemedInputBox
              label="Name"
              icon="person-outline"
              setState={setName}
              value={name}
            />
            <ThemedInputBox
              label="Email"
              icon="mail-outline"
              setState={setEmail}
              value={email}
            />
            <ThemedInputBox
              label="Password"
              icon="lock-outline"
              setState={setPassword}
              value={password}
            />

            {message !== "" && (
              <View style={styles.messageContainer}>
                <MaterialIcons size={20} color={"red"} name="error" />
                <ThemedText style={styles.messageText}>{message}</ThemedText>
              </View>
            )}

            <ThemedButton
              style={styles.registerButton}
              title="Register"
              onPress={handleSignup}
              isLoading={isLoading}
            />

            <ThemedText
              onPress={() => router.navigate("/")}
              style={styles.signInText}
            >
              Already have an account?{" "}
              <ThemedText type="link" style={styles.signInLink}>
                Sign in
              </ThemedText>
            </ThemedText>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    minHeight: "100%",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
    paddingVertical: 20,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
    minHeight: 60,
    justifyContent: "center",
    backgroundColor: "#dedede",
    padding: 20,
    borderRadius: 999,
    width: 100,
    alignSelf: "center",
  },
  companyName: {
    fontSize: 32,
    fontWeight: "900",
    textAlign: "center",
    color: "#222",
    marginBottom: 10,
    height: 50
  },
  logo: {
    width: 90,
    height: 90,
    resizeMode: "contain",
  },
  inputStyle: {
    flex: 1,
    fontSize: 16,
    paddingLeft: 10,
    color: "#222",
  },
  heading: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: "900",
    color: "gray",
    height: 40
  },
  formContainer: {
    width: "100%",
    gap: 15,
  },
  messageContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8d7da",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  messageText: {
    color: "red",
    marginLeft: 5,
  },
  signInText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
    color: "#000",
  },
  signInLink: {
    fontWeight: "bold",
    color: "#3f51b5",
  },
  registerButton: {
    backgroundColor: "#28a745",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
  },
  registerButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});