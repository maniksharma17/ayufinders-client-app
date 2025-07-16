import React, { useState } from 'react';
import { TextInput, TextProps, StyleSheet, View, TouchableOpacity, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ThemedText } from './ThemedText';
import MaterialIcons from '@expo/vector-icons/MaterialIcons'; 

export type ThemedInputBoxProps = Omit<TextProps, 'tabIndex'> & {
  label?: string;
  icon?: string;
  placeholder?: string;
  setState: (s: string) => void;
  value: string;
};

export const ThemedInputBox = React.memo(({
  style,
  label,
  icon,
  placeholder,
  value,
  setState,
  ...rest
}: ThemedInputBoxProps) => {
  const [showPassword, setShowPassword] = useState(false); // 👁 Password visibility state

  return (
    <View style={styles.container}>
      {/* Label & Icon */}
      {label && (
        <View style={styles.rowContainer}>
          {label === 'Password' ? (
            <MaterialIcons name="password" size={16} color="#000" />
          ) : (
            <Ionicons name={icon as any} size={16} color="#000" />
          )}
          <ThemedText style={styles.label}>{label}</ThemedText>
        </View>
      )}

      {/* Input Field */}
      <TextInput
        secureTextEntry={label === 'Password' && !showPassword} // Toggle visibility
        style={[styles.textInput, style]}
        placeholder={placeholder}
        placeholderTextColor="#adadad"
        onChangeText={(text) => setState(text)}
        value={value}
        {...rest}
      />

      {/* Show Password Toggle (Only for Password Field) */}
      {label === 'Password' && (
        <TouchableOpacity 
          style={styles.showPasswordContainer} 
          onPress={() => setShowPassword(!showPassword)}
        >
          <Ionicons 
            name={showPassword ? "eye-off-outline" : "eye-outline"} 
            size={18} 
            color="#000" 
          />
          <Text style={styles.showPasswordText}>
            {showPassword ? "Hide Password" : "Show Password"}
          </Text>
        </TouchableOpacity>
      )}
    </View> 
  );
});

const styles = StyleSheet.create({
  textInput: {
    padding: 10,
    fontSize: 18,
    borderRadius: 10,
    backgroundColor: "#ededed",
    color: "#000",
    height: 50
  },
  container: {
    flexDirection: 'column',
    gap: 2,
    marginBottom: 0,
    width: '100%',
  },
  rowContainer: {
    flexDirection: 'row',
    gap: 6,
    alignItems: "center",
  },
  label: {
    fontSize: 14,
    fontWeight: "800",
    color: "#000",
  },
  showPasswordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  showPasswordText: {
    marginLeft: 6,
    fontSize: 14,
    color: "#000",
  }
});
