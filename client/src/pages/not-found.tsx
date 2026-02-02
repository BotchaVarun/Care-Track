import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 p-4">
      <Card className="max-w-md w-full text-center shadow-xl border-slate-200">
        <CardContent className="pt-10 pb-10 space-y-6">
          <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="h-8 w-8 text-red-500" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-4xl font-display font-bold text-slate-900">404</h1>
            <p className="text-xl font-medium text-slate-700">Page Not Found</p>
            <p className="text-slate-500">
              The medical record or page you are looking for does not exist or has been moved.
            </p>
          </div>

          <Link href="/">
            <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8">
              Return Home
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
