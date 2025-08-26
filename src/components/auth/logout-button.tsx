"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { logout } from "@/actions/auth";
import { toast } from "sonner";

const LogoutButton = () => {
  const router = useRouter();
  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      toast.success("Logged out successfully");
      router.push("/auth/login");
    } else {
      toast.error(result.error);
    }
  };
  return <Button onClick={() => handleLogout()}>Logout</Button>;
};

export default LogoutButton;
