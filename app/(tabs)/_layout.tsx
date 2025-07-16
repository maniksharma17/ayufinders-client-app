import { Tabs } from 'expo-router';
import React from 'react';
import { ThemedText } from '@/components/ThemedText';
import { TabBarIcon } from '@/components/navigation/TabBarIcon';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { SidebarProvider } from '@/components/SidebarContext';
import Sidebar from '@/components/Sidebar';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  return (
      <SidebarProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#3f51b5",
          tabBarHideOnKeyboard: true,
          headerShown: false,
          tabBarStyle: {
            paddingBottom: 20,
            paddingTop: 5,
            height: 80, 
            backgroundColor: "white",
            shadowOpacity: 0.1,
          },
          tabBarIconStyle: {
          },
        }}>
        
        {/* Home Tab */}
        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
            tabBarLabel: () => (
              <ThemedText style={{ color: "black", fontSize: 10, fontWeight: "900" }}>Home</ThemedText>
            ),
            tabBarIcon: ({ focused }: any) => (
              <TabBarIcon size={24} name={focused ? 'home-sharp' : 'home-outline'} color={"#3f51b5"} />
            ),
          }}
        />

        {/* Downloads Tab */}
        <Tabs.Screen
          name="downloads"
          options={{
            title: 'Downloads',
            tabBarLabel: () => (
              <ThemedText style={{ color: "black", fontSize: 10, fontWeight: "900" }}>Downloads</ThemedText>
            ),
            tabBarIcon: ({ focused }: any) => (
              <TabBarIcon size={24} name={focused ? 'download' : 'download-outline'} color={"#3f51b5"} />
            ),
          }}
        />

        {/* Subscribe Tab */}
        <Tabs.Screen
          name="subscribe"
          options={{
            title: 'Subscribe',
            tabBarLabel: () => (
              <ThemedText style={{ color: "black", fontSize: 10, fontWeight: "900" }}>Subscribe</ThemedText>
            ),
            tabBarIcon: ({ focused }: any) => (
              <TabBarIcon size={24} name={focused ? 'notifications' : 'notifications-outline'} color={"#3f51b5"} />
            ),
          }}
        />

        {/* Account Tab */}
        <Tabs.Screen
          name="account"
          options={{
            title: 'Account',
            tabBarLabel: () => (
              <ThemedText style={{ color: "black", fontSize: 10, fontWeight: "900" }}>Account</ThemedText>
            ),
            tabBarIcon: ({ focused }: any) => (
              <TabBarIcon size={24} name={focused ? 'person-circle-sharp' : 'person-circle-outline'} color={"#3f51b5"} />
            ),
          }}
        />

      </Tabs>
      
      <Sidebar/>
      </SidebarProvider>
  );
}
