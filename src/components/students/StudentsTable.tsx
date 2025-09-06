import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, Users, Mail, GraduationCap, Trophy } from "lucide-react";

interface Student {
  id: string;
  name: string;
  email: string;
  college: string;
  totalEvents: number;
  attendedEvents: number;
  avgRating: number;
  status: "Active" | "Inactive";
}

const mockStudents: Student[] = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice.johnson@college.edu",
    college: "Engineering",
    totalEvents: 8,
    attendedEvents: 7,
    avgRating: 4.5,
    status: "Active"
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob.smith@college.edu", 
    college: "Business",
    totalEvents: 5,
    attendedEvents: 4,
    avgRating: 4.2,
    status: "Active"
  },
  {
    id: "3",
    name: "Carol Davis",
    email: "carol.davis@college.edu",
    college: "Arts & Sciences",
    totalEvents: 12,
    attendedEvents: 11,
    avgRating: 4.8,
    status: "Active"
  },
  {
    id: "4",
    name: "David Wilson",
    email: "david.wilson@college.edu",
    college: "Engineering",
    totalEvents: 3,
    attendedEvents: 2,
    avgRating: 3.9,
    status: "Inactive"
  }
];

const getStatusColor = (status: Student["status"]) => {
  switch (status) {
    case "Active": return "bg-success/10 text-success";
    case "Inactive": return "bg-muted text-muted-foreground";
  }
};

const getCollegeColor = (college: string) => {
  switch (college) {
    case "Engineering": return "bg-primary/10 text-primary";
    case "Business": return "bg-warning/10 text-warning";
    case "Arts & Sciences": return "bg-accent/50 text-accent-foreground";
    default: return "bg-muted text-muted-foreground";
  }
};

interface StudentsTableProps {
  searchTerm?: string;
  filterCollege?: string;
}

export const StudentsTable = ({ searchTerm = "", filterCollege = "all" }: StudentsTableProps) => {
  const filteredStudents = mockStudents.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCollege = filterCollege === "all" || student.college.toLowerCase().includes(filterCollege.toLowerCase());
    return matchesSearch && matchesCollege;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GraduationCap className="h-5 w-5" />
          Students ({filteredStudents.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>College</TableHead>
              <TableHead>Events</TableHead>
              <TableHead>Attendance Rate</TableHead>
              <TableHead>Avg Rating</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStudents.map((student) => (
              <TableRow key={student.id}>
                <TableCell>
                  <div>
                    <div className="font-medium">{student.name}</div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Mail className="h-3 w-3" />
                      {student.email}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className={getCollegeColor(student.college)}>
                    {student.college}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3 text-muted-foreground" />
                    {student.totalEvents} events
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    {student.attendedEvents}/{student.totalEvents} 
                    <span className="text-muted-foreground ml-1">
                      ({Math.round((student.attendedEvents / student.totalEvents) * 100)}%)
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Trophy className="h-3 w-3 text-warning" />
                    {student.avgRating}/5
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className={getStatusColor(student.status)}>
                    {student.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};