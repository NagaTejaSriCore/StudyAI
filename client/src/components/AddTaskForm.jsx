
import { useEffect, useState } from "react";
import { apiClient } from "../services/api";
import { useAuth } from "../context/AuthContext";

function AddTaskForm({ onAddTask }) {
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [priority, setPriority] = useState("medium");
  const [subjects, setSubjects] = useState([]);
  const [loadingSubjects, setLoadingSubjects] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  const userKey = user?._id || user?.id || user?.email || null;

  useEffect(() => {
    let isMounted = true;

    async function loadSubjects() {
      if (!userKey) {
        setSubjects([]);
        setSubjectId("");
        setLoadingSubjects(false);
        return;
      }

      setLoadingSubjects(true);

      try {
        const response = await apiClient("/subjects");

        if (isMounted) {
          const userSubjects = response.data || [];
          setSubjects(userSubjects);
          setSubjectId(userSubjects[0]?._id || "");
        }
      } catch (error) {
        if (isMounted) {
          setFormError(error.message || "Unable to load subjects");
        }
      } finally {
        if (isMounted) {
          setLoadingSubjects(false);
        }
      }
    }

    setSubjects([]);
    setSubjectId("");
    loadSubjects();

    return () => {
      isMounted = false;
    };
  }, [userKey]);

  function validateForm() {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Title is required";
    } else if (title.trim().length > 100) {
      newErrors.title = "Title cannot exceed 100 characters";
    }

    if (!subjectId) {
      newErrors.subject = "Please select a subject";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    setFormError("");

    try {
      const newTask = {
        title: title.trim(),
        subjectId,
        priority,
        status: "pending",
      };

      await onAddTask(newTask);

      setTitle("");
      setPriority("medium");
      setErrors({});
    } catch (error) {
      setFormError(error.message || "Unable to create task");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <h2>Add New Task</h2>

      <div>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          maxLength={100}
          onChange={(e) => {
            setTitle(e.target.value);
            setErrors((prev) => ({ ...prev, title: "" }));
          }}
        />

        {errors.title && (
          <p className="error-message">{errors.title}</p>
        )}
      </div>

      <div>
        <select
          value={subjectId}
          disabled={loadingSubjects || subjects.length === 0}
          onChange={(e) => {
            setSubjectId(e.target.value);
            setErrors((prev) => ({ ...prev, subject: "" }));
          }}
        >
          <option value="">
            {loadingSubjects ? "Loading subjects..." : "Select subject"}
          </option>

          {subjects.map((subject) => (
            <option key={subject._id} value={subject._id}>
              {subject.name}
            </option>
          ))}
        </select>

        {errors.subject && (
          <p className="error-message">{errors.subject}</p>
        )}

        {!loadingSubjects && subjects.length === 0 && (
          <p className="error-message">
            No subjects found. Please create a subject first.
          </p>
        )}
      </div>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      {formError && (
        <p className="error-message">{formError}</p>
      )}

      <button
        type="submit"
        disabled={submitting || loadingSubjects || subjects.length === 0}
      >
        {submitting ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
}

export default AddTaskForm;
