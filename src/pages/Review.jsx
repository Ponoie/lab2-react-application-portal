import { useFormStore } from "../store/useFormStore";
import { useNavigate } from "react-router-dom";

const Review = () => {
  const { formData, resetForm } = useFormStore();
  const navigate = useNavigate();

  const handleSubmit = () => {
    alert("Application submitted!");
    resetForm();
    navigate("/apply/step-1");
  };

  return (
    <div className="space-y-3">
      {Object.entries(formData).map(([key, value]) => (
        <p key={key}>
          <strong>{key}:</strong> {value}
        </p>
      ))}

      <div className="flex justify-between mt-6">
        <button onClick={() => navigate(-1)}>← Back</button>
        <button
          onClick={handleSubmit}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Confirm & Submit
        </button>
      </div>
    </div>
  );
};

export default Review;
