import { useState } from "react";
import axios from "axios";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);

  const createTask = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/tasks",
        {
          title,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Task Created");
      console.log(res.data);
      setTitle("");
setDescription("");
setTasks([...tasks, res.data]);
    } catch (err) {
      console.log(err);
    }
  };

  {tasks.length > 0 && (
  <>
    <h2
      style={{
        color: "white",
        marginTop: "30px",
        marginBottom: "15px",
      }}
    >
      Tasks
    </h2>

    {tasks.map((task) => (
      <div
        key={task._id}
        style={{
          background: "#334155",
          padding: "15px",
          borderRadius: "10px",
          marginBottom: "10px",
          color: "white",
        }}
      >
        <h3 style={{ margin: 0 }}>
          {task.title}
        </h3>

        <p
          style={{
            marginTop: "8px",
            color: "#cbd5e1",
          }}
        >
          {task.description}
        </p>
      </div>
    ))}
  </>
)}

  return (
  <div
    style={{
      minHeight: "100vh",
      background: "linear-gradient(to bottom right, #0f172a, #020617)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial, sans-serif",
    }}
  >
    <div
      style={{
        width: "550px",
        padding: "40px",
        background: "#1e293b",
        borderRadius: "16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "white",
          marginBottom: "15px",
          fontSize: "42px",
          fontWeight: "700",
        }}
      >
        Task Manager
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#94a3b8",
          marginBottom: "40px",
        }}
      >
        Create and manage your daily tasks
      </p>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          width: "100%",
          padding: "14px",
          marginBottom: "15px",
          borderRadius: "8px",
          border: "1px solid #475569",
          background: "#334155",
          color: "white",
          fontSize: "15px",
          boxSizing: "border-box",
        }}
      />

      <input
        type="text"
        placeholder="Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{
          width: "100%",
          padding: "14px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "1px solid #475569",
          background: "#334155",
          color: "white",
          fontSize: "15px",
          boxSizing: "border-box",
        }}
      />

      <button
        onClick={createTask}
        style={{
          width: "100%",
          padding: "14px",
          border: "none",
          borderRadius: "8px",
          background: "#3b82f6",
          color: "white",
          fontSize: "16px",
          fontWeight: "600",
          cursor: "pointer",
        }}
      >
        Create Task
      </button>
    </div>
  </div>
);
}

export default App;