import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Search } from "lucide-react";

const stages = [
  {
    title: "Carrier Acceptance",
    inProgress: 87,
    alerts: 23,
    resolved: 43,
  },
  {
    title: "Plate Assignment",
    inProgress: 87,
    alerts: 23,
    resolved: 43,
  },
  {
    title: "Arrival - Origin",
    inProgress: 87,
    alerts: 23,
    resolved: 43,
  },
  {
    title: "Loading - Origin",
    inProgress: 87,
    alerts: 23,
    resolved: 43,
  },
  {
    title: "In transit",
    departed: 43,
  },
];

export default function ShipmentPlan() {
  return (
    <div className="p-2 w-full">
      {/* Top Status Row */}
      <div className="flex justify-between text-xs text-gray-500 w-full">
        <span>
          <strong className="text-black">DeltaX update status</strong>{" "}
          <span className="text-green-500">●</span> Shipment plan last update
          from SAP at 15:12 PM
        </span>
        <span>
          <strong className="text-black">Programming file update status</strong>{" "}
          <span className="text-green-500">●</span>
        </span>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center w-full">
        <Button variant="outline" className="rounded-full px-4 py-1">
          Prev day
        </Button>
        <h2 className="text-lg font-semibold">
          Trips for shipment plan loaded on Tue, 5th Aug 2025
        </h2>
        <Button variant="outline" className="rounded-full px-4 py-1">
          Next day
        </Button>
      </div>

      <div className="flex gap-4">
        {stages.map((stage, i) => (
          <Card
            key={i}
            className="w-[280px] h-[285px] border border-gray-200 shadow-sm py-0"
          >
            <CardHeader className="bg-black text-white p-2 text-center rounded-t-lg">
              <CardTitle className="text-lg font-medium">
                {stage.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-2 space-y-1 text-xs">
              {stage.inProgress !== undefined && (
                <div className="flex justify-between text-green-600">
                  <span>In progress :</span>
                  <span>{stage.inProgress}</span>
                </div>
              )}
              {stage.alerts !== undefined && (
                <div className="flex justify-between text-red-500">
                  <span>Alerts :</span>
                  <span>{stage.alerts}</span>
                </div>
              )}
              {stage.resolved !== undefined && (
                <div className="flex justify-between text-gray-500">
                  <span>Resolved :</span>
                  <span>{stage.resolved}</span>
                </div>
              )}
              {stage.departed !== undefined && (
                <div className="flex justify-between text-purple-500">
                  <span>Departed from origin :</span>
                  <span>{stage.departed}</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters and Search */}
      <div className="flex items-center gap-2">
        <Select>
          <SelectTrigger className="w-40 text-xs h-8">
            <SelectValue placeholder="Current Stage" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="stage1">Stage 1</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-40 text-xs h-8">
            <SelectValue placeholder="Alert Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="status1">Status 1</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-40 text-xs h-8">
            <SelectValue placeholder="Pending with" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending1">Pending 1</SelectItem>
          </SelectContent>
        </Select>
        <div className="relative w-64">
          <Search className="absolute left-2 top-2 h-4 w-4 text-gray-500" />
          <Input placeholder="Search" className="pl-8 text-xs h-8" />
        </div>
        <Button variant="outline" className="h-8 px-3 text-xs">
          Download Data
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-md">
        <Table>
          <TableHeader>
            <TableRow className=" text-white text-lg">
              <TableHead>S.No.</TableHead>
              <TableHead>Folio No</TableHead>
              <TableHead>Alert raised at</TableHead>
              <TableHead>Alert Status</TableHead>
              <TableHead>Carrier assigned</TableHead>
              <TableHead>Current stage</TableHead>
              <TableHead>Action required</TableHead>
              <TableHead>Pending with</TableHead>
              <TableHead>Manual resolution</TableHead>
              <TableHead>Trip details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[1, 2, 3, 4, 5, 6].map((row) => (
              <TableRow key={row} className="text-md">
                <TableCell>{row}</TableCell>
                <TableCell>D123H23456</TableCell>
                <TableCell>15:00 hrs / Jul 29</TableCell>
                <TableCell>⚠️</TableCell>
                <TableCell>ABC Logistics</TableCell>
                <TableCell>Carrier Acceptance</TableCell>
                <TableCell>Accept trip</TableCell>
                <TableCell>Carrier</TableCell>
                <TableCell>-</TableCell>
                <TableCell>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-6 px-2 text-xs"
                  >
                    View ↗
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
