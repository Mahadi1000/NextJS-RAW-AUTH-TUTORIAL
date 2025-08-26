import React from "react";
import Link from "next/link";
import { CreateCategoryForm } from "@/components/category/create-category-form";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const CreateCategoryPage = () => {
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto">
        <div className="mb-6">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>
        </div>
        <CreateCategoryForm />
      </div>
    </div>
  );
};

export default CreateCategoryPage;
