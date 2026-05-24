import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

import { SearchIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function Search() {
    const [query, setQuery] = useState("");
    const [specialty, setSpecialty] = useState("all");
    const [language, setLanguage] = useState("all");
    const [availability, setAvailability] = useState("all");
    const [searchCount, setSearchCount] = useState(0);
    const resetFilters = () => {
      setQuery("");
      setSpecialty("all");
      setLanguage("all");
      setAvailability("all");
    };
    const handleSearch = () => {
      setSearchCount((prev) => prev + 1);
    };
    const filterSummary = useMemo(() => {
      const pieces = [
        query ? `Query: ${query}` : "Query: any",
        `Specialty: ${specialty}`,
        `Language: ${language}`,
        `Availability: ${availability}`,
      ];
      return `${pieces.join(" • ")} • Searches run: ${searchCount}`;
    }, [availability, language, query, searchCount, specialty]);
    const [nameFilter, setNameFilter] = useState("");
    const practitioners = [
      { id: "1", name: "Dr. Maya Chen", specialty: "Family Medicine", location: "Toronto, ON", language: "English", availability: "Today" },
      { id: "2", name: "Dr. Luc Tremblay", specialty: "Mental Health", location: "Montreal, QC", language: "French", availability: "This week" },
      { id: "3", name: "Aisha Noor", specialty: "Physiotherapy", location: "Calgary, AB", language: "English", availability: "Next week" },
    ];
    const filteredResults = useMemo(() => {
      const normalized = nameFilter.trim().toLowerCase();
      if (!normalized) {
        return practitioners;
      }
      return practitioners.filter((item) => item.name.toLowerCase().includes(normalized));
    }, [nameFilter]);
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10 min-w-0">
          <section className="w-full">
      <Card className="shadow-sm">
      <CardHeader>
      <CardTitle>Find a Practitioner</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or specialty" className="lg:col-span-2" />
      <Select value={specialty} onValueChange={setSpecialty}>
      <SelectTrigger><SelectValue placeholder="Specialty" /></SelectTrigger>
      <SelectContent>
      <SelectItem value="all">All specialties</SelectItem>
      <SelectItem value="family-medicine">Family Medicine</SelectItem>
      <SelectItem value="mental-health">Mental Health</SelectItem>
      <SelectItem value="physiotherapy">Physiotherapy</SelectItem>
      </SelectContent>
      </Select>
      <Select value={language} onValueChange={setLanguage}>
      <SelectTrigger><SelectValue placeholder="Language" /></SelectTrigger>
      <SelectContent>
      <SelectItem value="all">All languages</SelectItem>
      <SelectItem value="english">English</SelectItem>
      <SelectItem value="french">French</SelectItem>
      <SelectItem value="mandarin">Mandarin</SelectItem>
      </SelectContent>
      </Select>
      <Select value={availability} onValueChange={setAvailability}>
      <SelectTrigger><SelectValue placeholder="Availability" /></SelectTrigger>
      <SelectContent>
      <SelectItem value="all">Any time</SelectItem>
      <SelectItem value="today">Today</SelectItem>
      <SelectItem value="this-week">This week</SelectItem>
      <SelectItem value="next-week">Next week</SelectItem>
      </SelectContent>
      </Select>
      </div>
      <div className="flex flex-wrap items-center gap-3">
      <Button onClick={handleSearch}><SearchIcon className="mr-2 h-4 w-4" />Search</Button>
      <Button variant="outline" onClick={resetFilters}>Reset</Button>
      <p className="text-sm text-muted-foreground">{filterSummary}</p>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="w-full space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Input value={nameFilter} onChange={(event) => setNameFilter(event.target.value)} placeholder="Filter current results by name" className="max-w-sm" />
      <p className="text-sm text-muted-foreground">{filteredResults.length} practitioner(s) shown</p>
      </div>
      {filteredResults.length === 0 ? (
      <Card className="shadow-sm">
      <CardContent className="p-8 text-center text-sm text-muted-foreground">No matches yet. Try adjusting filters.</CardContent>
      </Card>
      ) : (
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {filteredResults.map((practitioner) => (
      <Card key={practitioner.id} className="shadow-sm">
      <CardHeader className="flex flex-row items-start gap-4 space-y-0">
      <Avatar>
      <AvatarFallback>{practitioner.name.split(" ").map((part) => part[0]).join("")}</AvatarFallback>
      </Avatar>
      <div className="space-y-1">
      <CardTitle className="text-lg">{practitioner.name}</CardTitle>
      <CardDescription>{practitioner.specialty} • {practitioner.location}</CardDescription>
      <div className="flex flex-wrap gap-2">
      <Badge variant="secondary">{practitioner.language}</Badge>
      <Badge>{practitioner.availability}</Badge>
      </div>
      </div>
      </CardHeader>
      <CardContent className="flex gap-2">
      <Button asChild variant="outline"><Link to={`/practitioner/${practitioner.id}`}>View Profile</Link></Button>
      <Button asChild><Link to={`/practitioner/${practitioner.id}`}>Book Now</Link></Button>
      </CardContent>
      </Card>
      ))}
      </div>
      )}
      </section>
      );
          )
      </div>
    </div>
  );
}