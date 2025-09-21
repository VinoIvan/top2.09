const tasks = [
  {task: "Write report", status: "completed", priority: "high"},
  {task: "Send email", status: "pending", priority: "low"},
  {task: "Call client", status: "pending", priority: "high"},
  {task: "Prepare meeting", status: "pending", priority: "high"}
];

tasks.forEach(task => {
  if (task.status !== "completed" && task.priority === "high") {
    console.log(task.task);
  }
});