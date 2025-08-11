import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { ChevronLeft, ChevronRight, Filter, Search } from "lucide-react";

import { Truck, ClipboardList, MapPin, Package, Send, Loader, AlertCircle, CheckCircle, Clock } from "lucide-react";

const stages = [
  {
    title: "Carrier Acceptance",
    icon: <Truck className="w-4 h-4 text-black" />,
    inProgress: 87,
    inProgressIcon: <Loader className="w-4 h-4 text-green-700" />,
    alerts: 23,
    alertsIcon: <AlertCircle className="w-4 h-4 text-red-700" />,
    resolved: 43,
    resolvedIcon: <CheckCircle className="w-4 h-4 text-purple-700" />
  },
  {
    title: "Plate Assignment",
    icon: <ClipboardList className="w-4 h-4 text-black" />,
    inProgress: 87,
    inProgressIcon: <Loader className="w-4 h-4 text-green-700" />,
    alerts: 23,
    alertsIcon: <AlertCircle className="w-4 h-4 text-red-700" />,
    resolved: 43,
    resolvedIcon: <CheckCircle className="w-4 h-4 text-purple-700" />
  },
  {
    title: "Arrival - Origin",
    icon: <MapPin className="w-4 h-4 text-black" />,
    inProgress: 87,
    inProgressIcon: <Loader className="w-4 h-4 text-green-700" />,
    alerts: 23,
    alertsIcon: <AlertCircle className="w-4 h-4 text-red-700" />,
    resolved: 43,
    resolvedIcon: <CheckCircle className="w-4 h-4 text-purple-700" />
  },
  {
    title: "Loading - Origin",
    icon: <Package className="w-4 h-4 text-black" />,
    inProgress: 87,
    inProgressIcon: <Loader className="w-4 h-4 text-green-700" />,
    alerts: 23,
    alertsIcon: <AlertCircle className="w-4 h-4 text-red-700" />,
    resolved: 43,
    resolvedIcon: <CheckCircle className="w-4 h-4 text-purple-700" />
  },
  {
    title: "In transit",
    icon: <Send className="w-4 h-4 text-black" />,
    departed: 43,
    inProgressIcon: <Clock className="w-4 h-4 text-green-700" />
  }
];

export default function ShipmentPlan() {
  return (
    <div className="p-2 w-full">
      {/* Top Status Row */}
      <div className="flex justify-between text-xs text-gray-500 w-full mb-4">
        <span>
          <strong className="text-black">DeltaX update status</strong> <span className="text-green-500">●</span>{" "}
          Shipment plan last update from SAP at 15:12 PM
        </span>
        <span>
          <strong className="text-black">Programming file update status</strong>{" "}
          <span className="text-green-500">●</span>
        </span>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center w-full mb-4">
        <Button variant="outline" className="rounded-full px-4 py-1">
          Prev day
        </Button>
        <h2 className="text-lg font-semibold">Trips for shipment plan loaded on Tue, 5th Aug 2025</h2>
        <Button variant="outline" className="rounded-full px-4 py-1">
          Next day
        </Button>
      </div>

      <div className="flex gap-2 items-start">
        {stages.map((stage, i) => (
          <React.Fragment key={i}>
            <Card className="w-64  py-0 shadow-md overflow-hidden rounded-lg">
              {/* Header */}
              <CardHeader className="bg-black p-0 relative">
                <div className="flex flex-col items-center pt-2 ">
                  <div className="bg-yellow-400 rounded-full w-12 h-12 flex items-center justify-center">
                    {stage.icon}
                  </div>
                  <CardTitle className=" text-white text-md font-semibold">{stage.title}</CardTitle>
                </div>
                {/* Yellow bottom border */}
                <div className="absolute bottom-0 left-0 w-full h-[3px] bg-yellow-400" />
              </CardHeader>

              {/* Content */}
              <CardContent className="flex flex-col gap-3 py-2 ">
                {stage.inProgress !== undefined && (
                  <div className="flex justify-between items-center bg-green-100 rounded-lg px-3 py-2 text-green-700 text-sm font-medium">
                    <div className="flex items-center gap-2">
                      {stage.inProgressIcon}
                      <span>In progress</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>{stage.inProgress}</span>
                      <Filter className="w-4 h-4 opacity-70" />
                    </div>
                  </div>
                )}

                {stage.alerts !== undefined && (
                  <div className="flex justify-between items-center bg-red-100 rounded-lg px-3 py-2 text-red-700 text-sm font-medium">
                    <div className="flex items-center gap-2">
                      {stage.alertsIcon}
                      <span>Alerts</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>{stage.alerts}</span>
                      <Filter className="w-4 h-4 opacity-70" />
                    </div>
                  </div>
                )}

                {stage.resolved !== undefined && (
                  <div className="flex justify-between items-center bg-purple-100 rounded-lg px-3 py-2 text-purple-700 text-sm font-medium">
                    <div className="flex items-center gap-2">
                      {stage.resolvedIcon}
                      <span>Resolved</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>{stage.resolved}</span>
                      <Filter className="w-4 h-4 opacity-70" />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </React.Fragment>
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
                  <Button variant="outline" size="sm" className="h-6 px-2 text-xs">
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
