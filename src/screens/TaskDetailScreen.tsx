import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { TaskContext } from "../context/TaskContext";

export default function TaskDetailScreen({ route, navigation }: any) {
  const { task } = route.params;
  const { updateTask } = useContext(TaskContext);

  const [remarks, setRemarks] = useState(task.remarks || "");
  const [status, setStatus] = useState(task.status);

  const save = () => {
    updateTask({ ...task, remarks, status });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Task Details</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.title}>{task.title}</Text>

        {/* Status */}
        <Text style={styles.label}>Status</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={status}
            onValueChange={setStatus}
            style={styles.picker}
          >
            <Picker.Item label="Pending" value="pending" />
            <Picker.Item label="Incompleted" value="incompleted" />
            <Picker.Item label="Completed" value="completed" />
          </Picker>
        </View>

        {/* Remarks */}
        <Text style={styles.label}>Remarks</Text>
        <TextInput
          value={remarks}
          onChangeText={setRemarks}
          style={styles.textArea}
          multiline
          placeholder="Add remarks here..."
          placeholderTextColor="#9CA3AF"
        />

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={save}>
          <Text style={styles.saveText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  /* Header */
  header: {
    backgroundColor: "#2563EB",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
  },

  /* Card */
  card: {
    backgroundColor: "#FFFFFF",
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginBottom: 6,
  },

  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    marginBottom: 16,
    overflow: "hidden",
  },

  picker: {
    height: 50,
  },

  textArea: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 12,
    minHeight: 90,
    textAlignVertical: "top",
    marginBottom: 20,
    fontSize: 14,
    color: "#111827",
  },

  saveButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  saveText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
