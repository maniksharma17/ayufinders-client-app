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
        <Stack.Screen name='subjectTopics/[name]/[type]/[id]/index' options={{headerShown: false}} />
        <Stack.Screen name='subTopics/[name]/[id]/index' options={{headerShown: false}} />
        <Stack.Screen name='questions/subjectTopicQuestions/[name]/[subjectTopicId]/index' options={{headerShown: false}} />
        <Stack.Screen name='questions/subTopicQuestions/[subTopicId]/index' options={{headerShown: false}} />
        <Stack.Screen name='index' options={{headerShown: false}} />
        </Stack>
        <Sidebar/>
      </SidebarProvider>
    </SafeAreaView>
  );
}
