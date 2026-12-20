
import { useEffect, useState } from "react";
import { apiClient } from "../services/api";
import { useAuth } from "../context/AuthContext";

function EditTaskForm({ task, onUpdateTask, onCancel }) {
  const { user } = useAuth();

  const [title, setTitle] = useState(task.title || "");
  const [subjectId, setSubjectId] = useState(
    task.subjectId || task.subject?._id || ""
  );
  const [priority, setPriority] = useState(
    (task.priority || "medium").toLowerCase()
  );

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
        setLoadingSubjects(false);
        return;
      }

      setLoadingSubjects(true);

      try {
        const response = await apiClient("/subjects");

        if (isMounted) {
          const userSubjects = response.data || [];
          setSubjects(userSubjects);

          const existingSubjectId =
            task.subjectId || task.subject?._id || "";

          const existingSubject = userSubjects.find(
            (subject) => subject._id === existingSubjectId
          );

          setSubjectId(existingSubject?._id || "");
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

    loadSubjects();

    return () => {
      isMounted = false;
    };
  }, [userKey, task.subjectId, task.subject]);

  async function handleSubmit(e) {
    e.preventDefault();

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

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    setFormError("");

    try {
      await onUpdateTask({
        ...task,
        title: title.trim(),
        subjectId,
        priority,
      });
    } catch (error) {
      setFormError(error.message || "Unable to update task");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <h2>Edit Task</h2>

      <div>
        <input
          type="text"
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
          <option value="">Select subject</option>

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

      <button type="submit" disabled={submitting || loadingSubjects}>
        {submitting ? "Saving..." : "Save Changes"}
      </button>

      <button type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}

export default EditTaskForm;
