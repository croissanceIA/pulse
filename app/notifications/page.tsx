"use client";

import { useState } from "react";
import { notifications } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AtSign,
  Trophy,
  Bell,
  AlertTriangle,
  CheckCheck,
  Inbox,
} from "lucide-react";

const typeIcons = {
  mention: AtSign,
  milestone: Trophy,
  system: Bell,
  alert: AlertTriangle,
} as const;

const typeColors = {
  mention: "text-blue-400 bg-blue-400/10",
  milestone: "text-amber-400 bg-amber-400/10",
  system: "text-violet-400 bg-violet-400/10",
  alert: "text-orange-400 bg-orange-400/10",
} as const;

const filters = ["all", "mentions", "system", "milestones"] as const;

const filterMap: Record<string, string | null> = {
  all: null,
  mentions: "mention",
  system: "system",
  milestones: "milestone",
};

export default function NotificationsPage() {
  const [items, setItems] = useState(notifications);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const unreadCount = items.filter((n) => !n.read).length;

  const filtered =
    filterMap[activeFilter] === null
      ? items
      : items.filter((n) => n.type === filterMap[activeFilter]);

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold">Notifications</h1>
          {unreadCount > 0 && (
            <Badge className="bg-violet-600 hover:bg-violet-600 text-white text-xs">
              {unreadCount} new
            </Badge>
          )}
        </div>
        {unreadCount > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={markAllRead}
            className="gap-2"
          >
            <CheckCheck className="h-4 w-4" />
            Mark all as read
          </Button>
        )}
      </div>

      {/* Filters */}
      <Tabs
        value={activeFilter}
        onValueChange={setActiveFilter}
        className="w-full"
      >
        <TabsList className="bg-muted/50">
          {filters.map((f) => (
            <TabsTrigger key={f} value={f} className="capitalize">
              {f === "all" ? "All" : f}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Notification List */}
      {filtered.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-16 text-center">
          <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-4">
            <Inbox className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground font-medium">No notifications</p>
          <p className="text-sm text-muted-foreground/70 mt-1">
            Nothing to see here for now.
          </p>
        </Card>
      ) : (
        <Card className="divide-y divide-border">
          {filtered.map((notif) => {
            const Icon =
              typeIcons[notif.type as keyof typeof typeIcons] || Bell;
            const colorClass =
              typeColors[notif.type as keyof typeof typeColors] ||
              "text-muted-foreground bg-muted";

            return (
              <div
                key={notif.id}
                className="flex items-start gap-4 p-4 transition-colors hover:bg-muted/50 cursor-pointer"
              >
                {/* Icon */}
                <div
                  className={`h-10 w-10 shrink-0 rounded-full flex items-center justify-center ${colorClass}`}
                >
                  <Icon className="h-4 w-4" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p
                      className={`text-sm font-medium ${!notif.read ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      {notif.title}
                    </p>
                    {!notif.read && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-violet-500" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5 truncate">
                    {notif.description}
                  </p>
                </div>

                {/* Time */}
                <span className="text-xs text-muted-foreground whitespace-nowrap pt-0.5">
                  {notif.time}
                </span>
              </div>
            );
          })}
        </Card>
      )}
    </div>
  );
}
