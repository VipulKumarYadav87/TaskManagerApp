import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { Task } from "../types/Task";

export default function TaskItem({ task, onPress }: { task: Task; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text>{task.title}</Text>
      <Text>{task.status}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderBottomWidth: 1 }
});
