'use client';

import { authClient } from "@/lib/auth-client";
import { Card, CardBody } from "@heroui/react";

const RecruiterPage = () => {
  const { data, isPending } = authClient.useSession();
  const user = data?.user;

  if (isPending) {
    return (
      <div className="flex items-center justify-center h-screen text-xl font-semibold">
        Loading...
      </div>
    );
  }

  const stats = [
    {
      title: "Total Job Posts",
      value: 48,
    },
    {
      title: "Total Applications",
      value: 1284,
    },
    {
      title: "Active Jobs",
      value: 18,
    },
    {
      title: "Job Closed",
      value: 32,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Welcome back, 
          {/* {user?.name || "Recruiter"} 👋 */}
        </h1>

        <p className="text-slate-400 mt-2">
          Manage your jobs and track applications from here.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <Card
            key={index}
            className="bg-slate-900 border border-slate-800 hover:border-blue-500 transition-all"
          >
            <div>
              <p className="text-slate-400 text-sm">{item.title}</p>

              <h2 className="text-4xl font-bold mt-2 text-blue-400">
                {item.value}
              </h2>
            </div>
          </Card>
        ))}
      </div>

      
    </div>
  );
};

export default RecruiterPage;