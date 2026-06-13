"use client";

import { useState } from "react";
import {
  Button,
  Card,
  Input,
  Switch,
} from "@heroui/react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";


export default function CreateJobPage() {
  const [isRemote, setIsRemote] = useState(false);
  const router =useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const jobs = Object.fromEntries(formData.entries())

    console.log(jobs,'gggggggggggggg');
    
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/jobs`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(jobs),
});

const data = await res.json();

console.log("Status:", res.status);
console.log("Response:", data);


    if(data.insertedId){
        toast.success('job post success')
        router.push('/dashboard/recruiter/jobs')
    }

    console.log(jobs);
  };

  const inputStyles = {
    input: "text-white",
    inputWrapper:
      "bg-zinc-950 border border-zinc-700 hover:border-zinc-600",
    label: "text-zinc-300",
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-6xl mx-auto">
        <Card className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl">
          <h1 className="text-4xl font-bold mb-8">
            Create New Job
          </h1>

          <form
            onSubmit={handleSubmit}
            className="space-y-10"
          >
            {/* Job Information */}
            <div>
              <h2 className="text-2xl font-semibold mb-6">
                Job Information
              </h2>

              <div className="grid md:grid-cols-2 gap-5">
                <Input
                  classNames={inputStyles}
                  name="title"
                  label="Job Title"
                  placeholder="Frontend Developer"
                  isRequired
                />

                <Input
                  classNames={inputStyles}
                  name="category"
                  label="Job Category"
                  placeholder="Software Development"
                  isRequired
                />

                <div>
                  <label className="block text-sm text-zinc-300 mb-2">
                    Job Type
                  </label>

                  <select
                    name="jobType"
                    required
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-3 text-white"
                  >
                    <option value="">
                      Select Job Type
                    </option>
                    <option value="Full-time">
                      Full-time
                    </option>
                    <option value="Part-time">
                      Part-time
                    </option>
                    <option value="Remote">
                      Remote
                    </option>
                    <option value="Contract">
                      Contract
                    </option>
                    <option value="Internship">
                      Internship
                    </option>
                  </select>
                </div>

                <Input
                  classNames={inputStyles}
                  type="date"
                  name="deadline"
                  label="Application Deadline"
                  isRequired
                />

                <Input
                  classNames={inputStyles}
                  type="number"
                  name="minSalary"
                  label="Minimum Salary"
                  isRequired
                />

                <Input
                  classNames={inputStyles}
                  type="number"
                  name="maxSalary"
                  label="Maximum Salary"
                  isRequired
                />

                <Input
                  classNames={inputStyles}
                  name="currency"
                  label="Currency"
                  placeholder="USD / BDT"
                  isRequired
                />
              </div>

              <div className="mt-6">
                <Switch
                  isSelected={isRemote}
                  onValueChange={setIsRemote}
                >
                  Remote Job
                </Switch>
              </div>

              {!isRemote && (
                <div className="grid md:grid-cols-2 gap-5 mt-5">
                  <Input
                    classNames={inputStyles}
                    name="city"
                    label="City"
                    placeholder="Dhaka"
                    isRequired
                  />

                  <Input
                    classNames={inputStyles}
                    name="country"
                    label="Country"
                    placeholder="Bangladesh"
                    isRequired
                  />
                </div>
              )}
            </div>

            {/* Job Description */}
            <div>
              <h2 className="text-2xl font-semibold mb-6">
                Job Description
              </h2>

              <div className="space-y-5">
                <div>
                  <label className="block text-zinc-300 mb-2">
                    Responsibilities
                  </label>

                  <textarea
                    name="responsibilities"
                    rows="6"
                    required
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-4 text-white resize-none"
                    placeholder="Write job responsibilities..."
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 mb-2">
                    Requirements
                  </label>

                  <textarea
                    name="requirements"
                    rows="6"
                    required
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-4 text-white resize-none"
                    placeholder="Write job requirements..."
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 mb-2">
                    Benefits (Optional)
                  </label>

                  <textarea
                    name="benefits"
                    rows="4"
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-4 text-white resize-none"
                    placeholder="Health insurance, bonuses, flexible hours..."
                  />
                </div>
              </div>
            </div>

            {/* Company Information */}
            <div>
              <h2 className="text-2xl font-semibold mb-6">
                Company Information
              </h2>

              <Input
                classNames={inputStyles}
                label="Company Name"
                value="Auto Filled Company Name"
                isReadOnly
              />

              <p className="text-zinc-400 text-sm mt-3">
                Company information is automatically loaded
                from the recruiter profile. Only approved
                companies can publish jobs.
              </p>
            </div>

            {/* Submit Button */}
            <Button
              color="primary"
              size="lg"
              type="submit"
              className="w-full font-semibold text-lg"
            >
              Publish Job
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}