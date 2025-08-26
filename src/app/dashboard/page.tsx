import LogoutButton from "@/components/auth/logout-button";
import { getSession } from "@/lib/session";
import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";

const DashboardPage = async () => {
  // const session = await getSession();
  // console.log(session);
  // if (!session) {
  //   redirect("/auth/login");
  // }
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <LogoutButton />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Link href="/create-category">
            <div className="p-6 border border-border rounded-lg hover:bg-accent transition-colors cursor-pointer">
              <h2 className="text-xl font-semibold mb-2">Create Category</h2>
              <p className="text-muted-foreground">
                Add a new category to organize your content
              </p>
            </div>
          </Link>

          {/* Add more dashboard cards here as needed */}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
