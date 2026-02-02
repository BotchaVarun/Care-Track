import { useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { useRecords } from "@/hooks/use-records";
import { format, differenceInYears } from "date-fns";
import {
  User,
  Calendar,
  MapPin,
  Phone,
  FileText,
  Pill,
  MoreVertical,
  Edit2,
  Trash2,
  Activity,
  Eye
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { RecordDialog } from "@/components/record-dialog";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const { user, userData, isLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { records, loading: recordsLoading, deleteRecord } = useRecords();

  useEffect(() => {
    if (!isLoading && !user) {
      setLocation("/login");
    }
  }, [user, isLoading, setLocation]);

  if (isLoading || !userData) {
    return (
      <div className="flex items-center justify-center min-h-[500px]">
        <div className="flex flex-col items-center gap-4">
          <Activity className="h-12 w-12 text-blue-500 animate-pulse" />
          <p className="text-slate-500 animate-pulse">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const age = userData.dob ? differenceInYears(new Date(), new Date(userData.dob)) : "N/A";

  return (
    <div className="space-y-8 pb-12">
      {/* Patient Profile Card */}
      <Card className="border-none shadow-xl shadow-slate-200/50 bg-gradient-to-r from-blue-600 to-cyan-600 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none" />
        <CardContent className="p-8 relative z-10">
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="h-20 w-20 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-inner">
                <User className="h-10 w-10 text-white" />
              </div>
              <div className="space-y-1">
                <h1 className="text-3xl font-display font-bold">{userData.fullName}</h1>
                <div className="flex flex-wrap gap-3 text-blue-100 text-sm">
                  <Badge variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm">
                    ID: {userData.patientId}
                  </Badge>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {age} years ({userData.gender})
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-blue-50">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 opacity-70" />
                {userData.phone}
              </div>
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 opacity-70" />
                {userData.email}
              </div>
              <div className="flex items-center gap-2 sm:col-span-2">
                <MapPin className="h-4 w-4 opacity-70" />
                {userData.address}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Records Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-display font-bold text-slate-900 flex items-center gap-2">
            <FileText className="h-6 w-6 text-blue-500" />
            Medical History
          </h2>
          <div className="flex gap-4">
            <Link href="/eye-screening">
              <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50">
                <Eye className="mr-2 h-4 w-4" /> AI Eye Screening
              </Button>
            </Link>
            <RecordDialog />
          </div>
        </div>

        {recordsLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 space-y-4">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-20 w-full" />
              </div>
            ))}
          </div>
        ) : records.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
            <div className="bg-slate-50 p-4 rounded-full w-fit mx-auto mb-4">
              <FileText className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-900">No records found</h3>
            <p className="text-slate-500 mb-6">Start by adding your first medical record</p>
            <RecordDialog />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {records.map((record) => (
              <Card key={record.id} className="group hover:shadow-lg hover:border-blue-200 transition-all duration-300">
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-slate-500 border-slate-200 font-normal">
                        {format(new Date(record.date), "MMM d, yyyy")}
                      </Badge>
                      <span className="text-xs text-slate-400 font-medium">
                        {record.hospital}
                      </span>
                    </div>
                    <CardTitle className="text-lg font-bold text-slate-900 line-clamp-1">
                      {record.diagnosis}
                    </CardTitle>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 text-slate-400 group-hover:text-slate-600">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <RecordDialog
                        mode="edit"
                        initialData={record}
                        trigger={
                          <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="cursor-pointer">
                            <Edit2 className="mr-2 h-4 w-4" /> Edit
                          </DropdownMenuItem>
                        }
                      />
                      <DropdownMenuItem
                        className="text-red-600 focus:text-red-600 cursor-pointer"
                        onClick={() => deleteRecord(record.id)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </CardHeader>
                <CardContent className="space-y-4 pt-2">
                  <div className="text-sm text-slate-600">
                    <span className="font-medium text-slate-900">Doctor:</span> {record.doctor}
                  </div>

                  <div className="bg-blue-50/50 p-3 rounded-lg space-y-1">
                    <div className="flex items-center gap-2 text-blue-700 font-medium text-sm">
                      <Pill className="h-4 w-4" /> Prescription
                    </div>
                    <p className="text-sm text-slate-700 whitespace-pre-wrap">{record.prescription}</p>
                  </div>

                  {record.notes && (
                    <div className="text-sm text-slate-500 border-t pt-3 mt-2">
                      <span className="font-medium text-slate-700">Notes:</span> {record.notes}
                    </div>
                  )}

                  {record.imageUrl && (
                    <div className="pt-2">
                      <a
                        href={record.imageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        <FileText className="h-4 w-4" /> View Attached Document
                      </a>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
