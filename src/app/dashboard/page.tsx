'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Clock, HeartPulse } from "lucide-react";
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle>Schedulers</CardTitle>
                    <CardDescription>Manage your automated jobs.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Clock className="w-6 h-6 text-primary" />
                            <span className="text-2xl font-bold">5</span>
                            <span className="text-muted-foreground">Active</span>
                        </div>
                        <Button size="sm" asChild>
                           <Link href="/dashboard/schedulers">
                                <PlusCircle className="w-4 h-4 mr-2" />
                                New
                           </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Monitors</CardTitle>
                    <CardDescription>Keep an eye on your job&apos;s health.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <HeartPulse className="w-6 h-6 text-green-500" />
                            <span className="text-2xl font-bold">12</span>
                            <span className="text-muted-foreground">Healthy</span>
                        </div>
                         <Button size="sm" asChild>
                           <Link href="/dashboard/monitors">
                                <PlusCircle className="w-4 h-4 mr-2" />
                                New
                           </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Team Members</CardTitle>
                    <CardDescription>Collaborate with your team.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <div className="flex -space-x-2 overflow-hidden">
                                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-background" src="https://picsum.photos/seed/1/32/32" alt="User 1" />
                                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-background" src="https://picsum.photos/seed/2/32/32" alt="User 2" />
                                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-background" src="https://picsum.photos/seed/3/32/32" alt="User 3" />
                            </div>
                            <span className="ml-4 text-muted-foreground">+2 more</span>
                        </div>
                        <Button variant="outline" size="sm">Manage</Button>
                    </div>
                </CardContent>
            </Card>
        </div>

        <div className="mt-8">
            <Card>
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>A log of recent job executions and alerts.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="text-center text-muted-foreground py-12">
                        <p>No recent activity to display.</p>
                        <p className="text-sm">Run a job or create a monitor to get started.</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
