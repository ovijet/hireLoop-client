"use client";

import { useState } from "react";
import { Button, Input } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";
import { createCompany } from "@/lib/action/company";

export default function RegisterCompanyPage() {
  const { data } = authClient.useSession();
  const user = data?.user;

  const [loading, setLoading] = useState(false);
  const [logoUrl, setLogoUrl] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5MB");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("image", file);

      const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

      const res = await fetch(
        `https://api.imgbb.com/1/upload?key=${apiKey}`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (data.success) {
        setLogoUrl(data.data.url);
        toast.success("Logo uploaded");
      }
    } catch (error) {
      console.log(error);
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const companyData = {
      companyName: formData.get("companyName"),
      industry: formData.get("industry"),
      website: formData.get("website"),
      location: formData.get("location"),
      employeeCount: formData.get("employeeCount"),
      description: formData.get("description"),
      logo: logoUrl,
      recruiterEmail: user?.email,
      recruiterName: user?.name,
      status: "Pending",
      createdAt: new Date(),
    };

    console.log(companyData,'fffffffff');

    
    const payload=await createCompany(companyData)
    if(payload.insertedId){
      toast.success('company profile created successfully')
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="bg-[#111827] border border-gray-800 rounded-2xl p-8">
        <h1 className="text-3xl font-bold">
          Register Company
        </h1>

        <p className="text-gray-400 mt-2">
          Enter your business details to start hiring on
          HireLoop.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6"
        >
          {/* Row 1 */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="mb-2 block">
                Company Name
              </label>

              <Input
                name="companyName"
                placeholder="e.g. Acme Corp"
                variant="bordered"
                isRequired
              />
            </div>

            <div>
              <label className="mb-2 block">
                Industry / Category
              </label>

              <select
                name="industry"
                className="w-full h-12 rounded-lg bg-[#1f2937] border border-gray-700 px-4"
              >
                <option>Technology</option>
                <option>Marketing</option>
                <option>Finance</option>
                <option>Healthcare</option>
                <option>Education</option>
              </select>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="mb-2 block">
                Website URL
              </label>

              <Input
                name="website"
                placeholder="https://company.com"
                variant="bordered"
              />
            </div>

            <div>
              <label className="mb-2 block">
                Location
              </label>

              <Input
                name="location"
                placeholder="City, Country"
                variant="bordered"
                isRequired
              />
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid md:grid-cols-2 gap-6 items-start">
            <div>
              <label className="mb-2 block">
                Employee Count Range
              </label>

              <select
                name="employeeCount"
                className="w-full h-12 rounded-lg bg-[#1f2937] border border-gray-700 px-4"
              >
                <option>1-10 employees</option>
                <option>11-50 employees</option>
                <option>51-200 employees</option>
                <option>201-500 employees</option>
                <option>500+ employees</option>
              </select>
            </div>

            <div>
              <label className="block mb-2">
                Company Logo
              </label>

              <div className="flex items-center gap-4">
                <label className="w-16 h-16 border border-dashed border-gray-600 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden hover:border-primary">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoUpload}
                  />

                  {logoUrl ? (
                    <img
                      src={logoUrl}
                      alt="logo"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl text-gray-400">
                      +
                    </span>
                  )}
                </label>

                <div>
                  <p className="font-medium">
                    {uploading
                      ? "Uploading..."
                      : "Upload Image"}
                  </p>

                  <p className="text-sm text-gray-400">
                    PNG, JPG up to 5MB
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block">
              Brief Description
            </label>

            <textarea
              name="description"
              rows={6}
              placeholder="Tell us about your company's mission and culture..."
              className="w-full rounded-xl bg-[#1f2937] border border-gray-700 p-4 outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 pt-4">
            <Button
              variant="bordered"
              type="button"
            >
              Cancel
            </Button>

            <Button
              color="primary"
              type="submit"
              isLoading={loading}
            >
              Register Company
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}