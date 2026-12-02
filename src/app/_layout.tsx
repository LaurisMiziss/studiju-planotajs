import { Stack } from "expo-router";
import { TaskProvider } from "../context/TaskContext";

export default function RootLayout() {
  return (
    <TaskProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "#1E293B",
          },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: {
            fontWeight: "bold",
          },
          contentStyle: {
            backgroundColor: "#F1F5F9",
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{ title: "Studiju plānotājs" }}
        />

        <Stack.Screen
          name="add"
          options={{ title: "Jauns uzdevums" }}
        />

        <Stack.Screen
          name="edit/[id]"
          options={{ title: "Rediģēt uzdevumu" }}
        />
      </Stack>
    </TaskProvider>
  );
}