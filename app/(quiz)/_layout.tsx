import React from "react";
import { Slot, Stack } from "expo-router";
import { SidebarProvider } from "@/components/SidebarContext";
import { SafeAreaView } from "react-native-safe-area-context";
import Sidebar from "@/components/Sidebar";

export default function CategoryLayout() {

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: "#fff"}}>
      <SidebarProvider>
        <Stack screenOptions={{
          headerShown: false
        }}></Stack>
        <Sidebar/>
      </SidebarProvider>
    </SafeAreaView>
  );
}
