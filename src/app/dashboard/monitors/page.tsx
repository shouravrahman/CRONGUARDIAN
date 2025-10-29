'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, MoreHorizontal, HeartPulse, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CreateMonitorDialog } from "@/components/dashboard/monitors/CreateMonitorDialog";
import { useState } from "react";
import { useUser, useFirestore, useCollection, useMemoFirebase, deleteDocumentNonBlocking } from "@/firebase";
import { collection, query, doc } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { DeleteMonitorDialog } from "@/components/dashboard/monitors/DeleteMonitorDialog";
import { useToast } from "@/hooks/use-toast";

interface Monitor {
    id: string;
    name: string;
    expectedInterval: string;
    schedulerId: string;
}

export default function MonitorsPage() {
    const [isCreateDialogOpen, setCreateDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedMonitor, setSelectedMonitor] = useState<Monitor | null>(null);
    const [isDeletePending, setDeletePending] = useState(false);

    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();

    // This would be dynamic in a real app
    const teamId = 'team-placeholder';
    const schedulerId = 'scheduler-placeholder';

    const monitorsQuery = useMemoFirebase(() => {
        if (!firestore || !teamId || !schedulerId) return null;
        // Note: The path needs to be updated to a real scheduler's ID
        return query(collection(firestore, `teams/${teamId}/schedulers/${schedulerId}/monitors`));
    }, [firestore, teamId, schedulerId]);

    const { data: monitors, isLoading: monitorsLoading } = useCollection<Monitor>(monitorsQuery);

    const isLoading = isUserLoading || monitorsLoading;

    const handleDeleteClick = (monitor: Monitor) => {
        setSelectedMonitor(monitor);
        setDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!firestore || !selectedMonitor) return;

        setDeletePending(true);
        // Note: The path needs to be updated to a real scheduler's ID
        const monitorRef = doc(firestore, `teams/${teamId}/schedulers/${schedulerId}/monitors/${selectedMonitor.id}`);
        
        try {
            await deleteDocumentNonBlocking(monitorRef);
            toast({
                title: "Monitor Deleted",
                description: `The monitor "${selectedMonitor.name}" has been deleted.`,
            });
            setDeleteDialogOpen(false);
            setSelectedMonitor(null);
        } catch (error) {
            console.error("Error deleting monitor: ", error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Could not delete the monitor. Please try again.'
            });
        } finally {
            setDeletePending(false);
        }
    };


    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Monitors</h1>
                    <p className="text-muted-foreground">Keep an eye on your job's health.</p>
                </div>
                <Button onClick={() => setCreateDialogOpen(true)}>
                    <PlusCircle className="w-4 h-4 mr-2" />
                    New Monitor
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Your Monitors</CardTitle>
                    <CardDescription>A list of all health checks for your jobs.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Expected Interval</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                Array.from({ length: 2 }).map((_, i) => (
                                    <TableRow key={i}>
                                        <TableCell><Skeleton className="h-4 w-[150px]" /></TableCell>
                                        <TableCell><Skeleton className="h-4 w-[100px]" /></TableCell>
                                        <TableCell><Skeleton className="h-4 w-[80px]" /></TableCell>
                                        <TableCell><Skeleton className="h-8 w-8 rounded-full" /></TableCell>
                                    </TableRow>
                                ))
                            ) : monitors && monitors.length > 0 ? (
                                monitors.map((monitor) => (
                                    <TableRow key={monitor.id} className="hover:bg-muted/50 transition-colors">
                                        <TableCell className="font-medium">{monitor.name}</TableCell>
                                        <TableCell>{monitor.expectedInterval}</TableCell>
                                        <TableCell>
                                            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-500/20 text-green-700 dark:text-green-400 flex items-center gap-1 w-fit">
                                               <HeartPulse className="w-3 h-3" /> Healthy
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button aria-haspopup="true" size="icon" variant="ghost">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                        <span className="sr-only">Toggle menu</span>
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem>Edit</DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        className="text-destructive"
                                                        onClick={() => handleDeleteClick(monitor)}
                                                    >
                                                        <Trash2 className="w-4 h-4 mr-2" />
                                                        Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-48 text-center">
                                        <div className="flex flex-col items-center gap-4">
                                            <HeartPulse className="w-12 h-12 text-muted-foreground/50" />
                                            <h3 className="text-xl font-semibold">No monitors yet</h3>
                                            <p className="text-muted-foreground">Get started by creating your first health monitor.</p>
                                            <Button size="sm" className="mt-2" onClick={() => setCreateDialogOpen(true)}>
                                                <PlusCircle className="w-4 h-4 mr-2" />
                                                New Monitor
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            
            <CreateMonitorDialog open={isCreateDialogOpen} onOpenChange={setCreateDialogOpen} teamId={teamId} schedulerId={schedulerId} />
            <DeleteMonitorDialog
                open={isDeleteDialogOpen}
                onOpenChange={setDeleteDialogOpen}
                onConfirm={handleDeleteConfirm}
                isPending={isDeletePending}
                monitorName={selectedMonitor?.name}
            />
        </div>
    );
}
