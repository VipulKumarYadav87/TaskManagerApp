import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { AuthContext } from "../context/AuthContext";
import { TaskContext } from "../context/TaskContext";

export default function TaskListScreen({ navigation }: any) {
  const { logout } = useContext(AuthContext);
  const { tasks, lastSynced, fetchTasks, syncTasks } =
    useContext(TaskContext);

  const renderTask = ({ item }: any) => {
    const statusColor =
      item.status === "completed"
        ? "#16A34A"
        : item.status === "incomplete"
        ? "#DC2626"
        : "#F59E0B";

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("TaskDetail", { task: item })}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.taskTitle} numberOfLines={1}>
            {item.title}
          </Text>

          <View
            style={[styles.statusBadge, { backgroundColor: statusColor }]}
          >
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        </View>

        {item.remarks ? (
          <Text style={styles.remarks} numberOfLines={2}>
            {item.remarks}
          </Text>
        ) : null}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tasks</Text>

        <View style={styles.headerActions}>
          <Text style={styles.action} onPress={fetchTasks}>
            Refresh
          </Text>
          <Text style={styles.action} onPress={syncTasks}>
            Sync
          </Text>
          <Text style={styles.logout} onPress={logout}>
            Logout
          </Text>
        </View>
      </View>

      {/* Last Synced */}
      {lastSynced && (
        <Text style={styles.lastSynced}>
          Last synced: {new Date(lastSynced).toLocaleString()}
        </Text>
      )}

      {/* Task List */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderTask}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 16,
  },

  /* Header */
  header: {
    backgroundColor: "#7ec2ac",
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 12,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },

  headerActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  action: {
    color: "#DBEAFE",
    fontSize: 14,
    fontWeight: "500",
  },

  logout: {
    color: "#FECACA",
    fontSize: 14,
    fontWeight: "600",
  },

  lastSynced: {
    fontSize: 12,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 8,
  },

  /* Task Card */
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },

  taskTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    flex: 1,
    marginRight: 8,
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  statusText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize",
  },

  remarks: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 4,
  },
});
