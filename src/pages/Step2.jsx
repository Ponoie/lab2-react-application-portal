import { useFormStore } from "../store/useFormStore";
import { useNavigate } from "react-router-dom";

const Step2 = () => {
  const { formData, updateFormData } = useFormStore();
  const navigate = useNavigate();

  const handleNext = () => {
    if (!formData.email) {
      navigate("/apply/step-1");
      return;
    }
    navigate("/apply/review");
  };

  return (
    <div className="space-y-4">
      <textarea
        placeholder="Experience"
        className="w-full p-2 border rounded"
        value={formData.experience}
        onChange={(e) => updateFormData({ experience: e.target.value })}
      />

      <textarea
        placeholder="Skills"
        className="w-full p-2 border rounded"
        value={formData.skills}
        onChange={(e) => updateFormData({ skills: e.target.value })}
      />

      <div className="flex justify-between">
        <button onClick={() => navigate(-1)}>← Back</button>
        <button
          onClick={handleNext}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Review →
        </button>
      </div>
    </div>
  );
};

export default Step2;
