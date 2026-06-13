"use client";

import React from "react";
import {
  Button,
  Card,
  Description,
  FieldError,
  Form,
  Input,
  Radio,
  Label,  RadioGroup,
  TextField,
} from "@heroui/react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";
// import { Label, Radio, RadioGroup} from "@heroui/react";

const RegisterPage = () => {
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const userData = Object.fromEntries(formData.entries());


    console.log(userData);

    const { data, error } = await authClient.signUp.email({
      name: userData.name,
      email: userData.email,
      password: userData.password,
      image: userData.image,
      role: userData.role
      
    });
    // console.log(data,'ddddddddd');
    if (data) {
    router.push("/");

      toast('login successful')
    }

    if (error) {
     toast(error?.message)
      return;
    }

    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#0B1120] relative overflow-hidden flex items-center justify-center px-4">
      {/* Background Blur */}
      <div className="absolute top-0 left-0 h-72 w-72 bg-violet-600/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 bg-cyan-500/20 blur-[120px]" />

      <Card className="relative w-full max-w-md border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl rounded-3xl">
        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-white">S</span>
            </div>

            <h1 className="text-3xl font-bold text-white">
              Create Account
            </h1>

            <p className="text-slate-400 mt-2">
              Join StudyNook and start booking rooms
            </p>
          </div>

          <Form onSubmit={handleSubmit} className="space-y-5">
            <TextField isRequired name="name">
              <Label className="text-slate-300">Full Name</Label>
              <Input
                placeholder="John Doe"
                className="bg-white/5"
              />
              <FieldError />
            </TextField>

            <TextField isRequired name="image">
              <Label className="text-slate-300">Profile Image URL</Label>
              <Input
                placeholder="https://example.com/avatar.jpg"
                className="bg-white/5"
              />
              <FieldError />
            </TextField>

            <TextField isRequired name="email" type="email">
              <Label className="text-slate-300">Email Address</Label>
              <Input
                placeholder="john@example.com"
                className="bg-white/5"
              />
              <FieldError />
            </TextField>

            <TextField
              isRequired
              name="password"
              type="password"
              minLength={8}
            >
              <Label className="text-slate-300">Password</Label>
              <Input
                placeholder="••••••••"
                className="bg-white/5"
              />
              <Description className="text-slate-500 text-xs">
                Minimum 8 characters required
              </Description>
              <FieldError />
            </TextField>
<div className="flex flex-col gap-4 ">
      <Label className='text-white'>Subscription plan</Label>
      <RadioGroup defaultValue="JobSeeker" name="role" orientation="horizontal">
        <Radio value="JobSeeker" className='text-white'>
          <Radio.Control>
            <Radio.Indicator />
          </Radio.Control>
          <Radio.Content>
            <Label className='text-white'>JobSeeker</Label>
          </Radio.Content>
        </Radio>
        <Radio value="Recruiter">
          <Radio.Control>
            <Radio.Indicator />
          </Radio.Control>
          <Radio.Content>
            <Label className='text-white'>Recruiter</Label>
          </Radio.Content>
        </Radio>
        
      </RadioGroup>
    </div>


            <Button
              type="submit"
              className="w-full h-12 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold hover:scale-[1.02] transition-all"
            >
              Create Account
            </Button>
          </Form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-slate-500">OR</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Google */}
          <Button
            variant="bordered"
            className="w-full h-12 border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
          >
            Continue with Google
          </Button>

          {/* Footer */}
          <p className="text-center text-sm text-slate-400 mt-6">
            Already have an account?{" "}
            <span className="text-violet-400 cursor-pointer hover:text-violet-300">
              Sign In
            </span>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default RegisterPage;