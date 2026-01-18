import { useFormStore } from "../store/useFormStore";
import { useNavigate } from "react-router-dom";

const Step1 = () => {
  const { formData, updateFormData } = useFormStore();
  const navigate = useNavigate();

  const handleNext = () => {
    if (!formData.email) {
      alert("Please enter email");
      return;
    }
    navigate("/apply/step-2");
  };

  return (
    <div className="space-y-4">
      <input
        placeholder="First Name"
        className="w-full p-2 border rounded"
        value={formData.firstName}
        onChange={(e) => updateFormData({ firstName: e.target.value })}
      />

      <input
        placeholder="Last Name"
        className="w-full p-2 border rounded"
        value={formData.lastName}
        onChange={(e) => updateFormData({ lastName: e.target.value })}
      />

      <input
        placeholder="Email"
        className="w-full p-2 border rounded"
        value={formData.email}
        onChange={(e) => updateFormData({ email: e.target.value })}
      />

      <button
        onClick={handleNext}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Next →
      </button>
    </div>
  );
};

export default Step1;
