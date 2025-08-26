import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-black font-heading">
            Auth System Demo
          </CardTitle>
          <CardDescription>
            A comprehensive Next.js authentication system for educational
            purposes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            <Button asChild className="w-full">
              <Link href="/auth/login">Sign In</Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/auth/register">Create Account</Link>
            </Button>
          </div>
          <div className="text-center text-sm text-muted-foreground">
            <p>Educational demo showcasing:</p>
            <ul className="mt-2 space-y-1 text-xs">
              <li>• Iron Session management</li>
              <li>• External API integration</li>
              <li>• Google OAuth</li>
              <li>• Protected routes</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
