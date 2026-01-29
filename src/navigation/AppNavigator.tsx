// src/navigation/AppNavigator.tsx
import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native"; // ✅ must have
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import TaskListScreen from "../screens/TaskListScreen";
import TaskDetailScreen from "../screens/TaskDetailScreen";
import { AuthContext } from "../context/AuthContext";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { token } = useContext(AuthContext);

  return (
    <NavigationContainer> {/* ✅ must wrap navigator */}
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        {!token ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            <Stack.Screen name="TaskList" component={TaskListScreen} options={{ title: "Tasks" }} />
            <Stack.Screen name="TaskDetail" component={TaskDetailScreen} options={{ title: "Task Detail" }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
