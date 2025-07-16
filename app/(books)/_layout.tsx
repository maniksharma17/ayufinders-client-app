import React from "react";
import { Stack } from "expo-router";
import { SidebarProvider } from "@/components/SidebarContext";
import { SafeAreaView } from "react-native-safe-area-context";
import Sidebar from "@/components/Sidebar";

export default function CategoryLayout() {

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "#fff"}}>
      <SidebarProvider>
        <Stack screenOptions={{
          headerShown: false
        }}>
        <Stack.Screen name='index' options={{headerShown: false}} />
        <Stack.Screen name='sections/[name]/[id]/index' options={{headerShown: false}} />
        <Stack.Screen name='questions/book/[name]/[id]/index' options={{headerShown: false}} />
        <Stack.Screen name='questions/section/[name]/[id]/index' options={{headerShown: false}} />
        </Stack>
        <Sidebar/>
      </SidebarProvider>
    </SafeAreaView>
  );
}
