"use client";

import type React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2, Tag, FileText, Image, ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { createCategory } from "@/actions/category";

export function CreateCategoryForm() {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [image, setImage] = useState<string>("");
  const [bannerImage, setBannerImage] = useState<string>("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("image", image);
      formData.append("bannerImage", bannerImage);

      const result = await createCategory(formData);

      if (result.success) {
        toast.success("Category created successfully!");
        setIsLoading(false);

        // Reset form
        setTitle("");
        setDescription("");
        setImage("");
        setBannerImage("");

        // Redirect to dashboard or categories list
     //    router.push("/dashboard");
      } else {
        toast.error(result.error);
        setError(result.error);
        setIsLoading(false);
      }
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "An unexpected error occurred";
      setError(errorMessage);
      toast.error(errorMessage);
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">
          Create Category
        </CardTitle>
        <CardDescription className="text-center">
          Add a new category to organize your content
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label
              htmlFor="title"
              className="text-sm font-medium text-foreground"
            >
              Category Title
            </Label>
            <div className="relative">
              <Tag className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="title"
                type="text"
                placeholder="Enter category title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                disabled={isLoading}
                className="pl-10 bg-input border-border focus:ring-ring"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="description"
              className="text-sm font-medium text-foreground"
            >
              Description
            </Label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <textarea
                id="description"
                placeholder="Enter category description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                disabled={isLoading}
                className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pl-10 resize-none"
                rows={3}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="image"
              className="text-sm font-medium text-foreground"
            >
              Category Image URL
            </Label>
            <div className="relative">
              <Image className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="image"
                type="url"
                placeholder="https://example.com/category-image.jpg"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                required
                disabled={isLoading}
                className="pl-10 bg-input border-border focus:ring-ring"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="bannerImage"
              className="text-sm font-medium text-foreground"
            >
              Banner Image URL
            </Label>
            <div className="relative">
              <ImageIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="bannerImage"
                type="url"
                placeholder="https://example.com/banner-image.jpg"
                value={bannerImage}
                onChange={(e) => setBannerImage(e.target.value)}
                required
                disabled={isLoading}
                className="pl-10 bg-input border-border focus:ring-ring"
              />
            </div>
          </div>

          {/* Image Previews */}
          {(image || bannerImage) && (
            <div className="space-y-4 pt-4 border-t border-border">
              <h3 className="text-sm font-medium text-foreground">
                Image Previews
              </h3>

              {image && (
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">
                    Category Image
                  </Label>
                  <div className="relative w-full h-32 rounded-md border border-border overflow-hidden">
                    <img
                      src={image}
                      alt="Category preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                        target.nextElementSibling?.classList.remove("hidden");
                      }}
                    />
                    <div className="hidden absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground text-xs">
                      Invalid image URL
                    </div>
                  </div>
                </div>
              )}

              {bannerImage && (
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">
                    Banner Image
                  </Label>
                  <div className="relative w-full h-24 rounded-md border border-border overflow-hidden">
                    <img
                      src={bannerImage}
                      alt="Banner preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                        target.nextElementSibling?.classList.remove("hidden");
                      }}
                    />
                    <div className="hidden absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground text-xs">
                      Invalid image URL
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating Category...
              </>
            ) : (
              "Create Category"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
