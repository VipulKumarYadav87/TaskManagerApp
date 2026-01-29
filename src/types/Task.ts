export interface Task {
  id: number;
  title: string;
  status: "pending" | "completed";
  remarks: string;
}
