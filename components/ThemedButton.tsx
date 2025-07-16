import { Text, type TextProps, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';

export type ThemedButtonProps = TextProps & {
  title: string;
  isLoading: boolean;
  onPress: () => void;
};

export function ThemedButton({ title, onPress, isLoading }: ThemedButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, { opacity: isLoading ? 0.5 : 1 }]}
      onPress={onPress}
      disabled={isLoading}
    >
      {isLoading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#3f51b5", // Green theme
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    elevation: 2,
    marginTop: 10,
  },
  text: {
    fontSize: 16,
    fontWeight: "900",
    color: "#fff", // White text
  },
});
