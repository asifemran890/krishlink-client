import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { createCrop } from "../utils/api";

const AddCrop = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Add New Crop - KrishiLink";
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const cropData = {
        name: data.name,
        type: data.type,
        pricePerUnit: parseFloat(data.pricePerUnit),
        unit: data.unit,
        quantity: parseFloat(data.quantity),
        description: data.description,
        location: data.location,
        image: data.image,
        owner: {
          ownerName: user.displayName || user.email,
          ownerEmail: user.email,
        },
      };

      await createCrop(cropData);
      navigate("/my-posts");
    } catch (error) {
      console.error("Error creating crop:", error);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-base-200 to-base-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-3   ">
            Add New Crop
          </h1>
          
        </div>

        {/* Form Card */}
        <div className="card bg-base-100 shadow-2xl border border-base-300">
          <div className="card-body p-6 sm:p-8 lg:p-10">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Basic Information Section */}
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base">
                        Crop Name
                      </span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Organic Wheat"
                      className={`input input-bordered w-full focus:input-primary transition-all ${
                        errors.name ? "input-error" : ""
                      }`}
                      {...register("name", {
                        required: "Crop name is required",
                      })}
                    />
                    {errors.name && (
                      <label className="label">
                        <span className="label-text-alt text-error">
                          {errors.name.message}
                        </span>
                      </label>
                    )}
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base">
                        Type
                      </span>
                    </label>
                    <select
                      className={`select select-bordered w-full focus:select-primary transition-all ${
                        errors.type ? "select-error" : ""
                      }`}
                      {...register("type", {
                        required: "Crop type is required",
                      })}
                    >
                      <option value="">Select type</option>
                      <option value="Vegetable"> Vegetable</option>
                      <option value="Fruit"> Fruit</option>
                      <option value="Grain"> Grain</option>
                      <option value="Cash Crop"> Cash Crop</option>
                      <option value="Other"> Other</option>
                    </select>
                    {errors.type && (
                      <label className="label">
                        <span className="label-text-alt text-error">
                          {errors.type.message}
                        </span>
                      </label>
                    )}
                  </div>
                </div>
              </div>

              {/* Pricing & Quantity Section */}
              <div className="divider"></div>
              <div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base">
                        Price per Unit
                      </span>
                    </label>
                    <label className="input-group">
                      <span className="bg-base-200">৳</span>
                      <input
                        type="number"
                        step="0.01"
                        placeholder="25.00"
                        className={`input input-bordered w-full focus:input-primary transition-all ${
                          errors.pricePerUnit ? "input-error" : ""
                        }`}
                        {...register("pricePerUnit", {
                          required: "Price is required",
                          min: {
                            value: 0.01,
                            message: "Price must be greater than 0",
                          },
                        })}
                      />
                    </label>
                    {errors.pricePerUnit && (
                      <label className="label">
                        <span className="label-text-alt text-error">
                          {errors.pricePerUnit.message}
                        </span>
                      </label>
                    )}
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base">
                        Unit
                      </span>
                    </label>
                    <select
                      className={`select select-bordered w-full focus:select-primary transition-all ${
                        errors.unit ? "select-error" : ""
                      }`}
                      {...register("unit", {
                        required: "Unit is required",
                      })}
                    >
                      <option value="">Select unit</option>
                      <option value="kg">Kilogram (kg)</option>
                      <option value="ton">Ton</option>
                      <option value="bag">Bag</option>
                      <option value="quintal">Quintal</option>
                      <option value="piece">Piece</option>
                    </select>
                    {errors.unit && (
                      <label className="label">
                        <span className="label-text-alt text-error">
                          {errors.unit.message}
                        </span>
                      </label>
                    )}
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-base">
                        Available Quantity
                      </span>
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="500"
                      className={`input input-bordered w-full focus:input-primary transition-all ${
                        errors.quantity ? "input-error" : ""
                      }`}
                      {...register("quantity", {
                        required: "Quantity is required",
                        min: {
                          value: 0.01,
                          message: "Quantity must be greater than 0",
                        },
                      })}
                    />
                    {errors.quantity && (
                      <label className="label">
                        <span className="label-text-alt text-error">
                          {errors.quantity.message}
                        </span>
                      </label>
                    )}
                  </div>
                </div>
              </div>

              {/* Location Section */}
              <div className="divider"></div>
              <div>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  Location
                </h2>
                <div className="form-control">
                  <input
                    type="text"
                    placeholder="e.g., Rajshahi, Bangladesh"
                    className={`input input-bordered w-full focus:input-primary transition-all ${
                      errors.location ? "input-error" : ""
                    }`}
                    {...register("location", {
                      required: "Location is required",
                    })}
                  />
                  {errors.location && (
                    <label className="label">
                      <span className="label-text-alt text-error">
                        {errors.location.message}
                      </span>
                    </label>
                  )}
                </div>
              </div>

              {/* Image Section */}
              <div className="divider"></div>
              <div>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  Crop Image
                </h2>
                <div className="form-control">
                  <input
                    type="url"
                    placeholder="https://i.ibb.co/xxxxx/image.jpg"
                    className={`input input-bordered w-full focus:input-primary transition-all ${
                      errors.image ? "input-error" : ""
                    }`}
                    {...register("image", {
                      required: "Image URL is required",
                      pattern: {
                        value: /^https?:\/\/.+/i,
                        message:
                          "Please enter a valid URL starting with http:// or https://",
                      },
                    })}
                  />
                  
                  
                </div>
              </div>

              {/* Description Section */}
  
              <div>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  Description
                </h2>
                <div className="form-control">
                  <textarea
                    className={`textarea textarea-bordered h-36 w-full focus:textarea-primary transition-all resize-none ${
                      errors.description ? "textarea-error" : ""
                    }`}
                    placeholder="Describe your crop: quality, farming practices, harvest date, etc."
                    {...register("description", {
                      required: "Description is required",
                      minLength: {
                        value: 20,
                        message: "Description must be at least 20 characters",
                      },
                    })}
                  ></textarea>
                  {errors.description && (
                    <label className="label">
                      <span className="label-text-alt text-error">
                        {errors.description.message}
                      </span>
                    </label>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-end pt-4">
                <button
                  type="button"
                  className="btn btn-ghost btn-lg gap-2 order-2 sm:order-1"
                  onClick={() => navigate(-1)}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-lg gap-2 order-1 sm:order-2 shadow-lg hover:shadow-xl transition-all"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="loading loading-spinner"></span>
                      Creating...
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                      Add Crop
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCrop;
