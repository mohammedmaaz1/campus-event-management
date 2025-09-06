import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, Users, Calendar, MapPin } from "lucide-react";

interface Event {
  id: string;
  name: string;
  type: "Workshop" | "Seminar" | "Hackathon" | "Fest";
  date: string;
  location: string;
  registrations: number;
  maxCapacity: number;
  status: "Upcoming" | "Ongoing" | "Completed";
}

const mockEvents: Event[] = [
  {
    id: "1",
    name: "AI/ML Workshop",
    type: "Workshop",
    date: "2024-03-15",
    location: "Lab A-101",
    registrations: 45,
    maxCapacity: 50,
    status: "Upcoming"
  },
  {
    id: "2", 
    name: "Annual Tech Fest",
    type: "Fest",
    date: "2024-03-20",
    location: "Main Auditorium",
    registrations: 120,
    maxCapacity: 150,
    status: "Upcoming"
  },
  {
    id: "3",
    name: "Blockchain Seminar",
    type: "Seminar", 
    date: "2024-03-10",
    location: "Room B-202",
    registrations: 30,
    maxCapacity: 40,
    status: "Completed"
  }
];

const getStatusColor = (status: Event["status"]) => {
  switch (status) {
    case "Upcoming": return "bg-warning/10 text-warning";
    case "Ongoing": return "bg-success/10 text-success";
    case "Completed": return "bg-muted text-muted-foreground";
  }
};

const getTypeColor = (type: Event["type"]) => {
  switch (type) {
    case "Workshop": return "bg-primary/10 text-primary";
    case "Seminar": return "bg-accent/50 text-accent-foreground";
    case "Hackathon": return "bg-destructive/10 text-destructive";
    case "Fest": return "bg-success/10 text-success";
  }
};

interface EventsTableProps {
  searchTerm?: string;
  filterType?: string;
}

export const EventsTable = ({ searchTerm = "", filterType = "all" }: EventsTableProps) => {
  const filteredEvents = mockEvents.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || event.type.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesType;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Recent Events
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Event Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Registrations</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEvents.map((event) => (
              <TableRow key={event.id}>
                <TableCell className="font-medium">{event.name}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className={getTypeColor(event.type)}>
                    {event.type}
                  </Badge>
                </TableCell>
                <TableCell>{new Date(event.date).toLocaleDateString()}</TableCell>
                <TableCell className="flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-muted-foreground" />
                  {event.location}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3 text-muted-foreground" />
                    {event.registrations}/{event.maxCapacity}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className={getStatusColor(event.status)}>
                    {event.status}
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