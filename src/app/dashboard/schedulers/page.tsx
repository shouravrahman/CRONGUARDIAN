'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, MoreHorizontal, Clock, Trash2, Loader2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CreateSchedulerDialog } from "@/components/dashboard/schedulers/CreateSchedulerDialog";
import { useState } from "react";
import { useUser, useFirestore, useCollection, useMemoFirebase, deleteDocumentNonBlocking } from "@/firebase";
import { collection, query, doc } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { DeleteSchedulerDialog } from "@/components/dashboard/schedulers/DeleteSchedulerDialog";
import { useToast } from "@/hooks/use-toast";


// Define the scheduler type based on your schema
interface Scheduler {
    id: string;
    name: string;
    schedule: string;
    targetUrl: string;
    teamId: string;
}

export default function SchedulersPage() {
    const [isCreateDialogOpen, setCreateDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedScheduler, setSelectedScheduler] = useState<Scheduler | null>(null);
    const [isDeletePending, setDeletePending] = useState(false);

    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();

    // To be replaced with actual team logic
    const teamId = 'team-placeholder';

    const schedulersQuery = useMemoFirebase(() => {
        if (!firestore || !teamId) return null;
        return query(collection(firestore, `teams/${teamId}/schedulers`));
    }, [firestore, teamId]);

    const { data: schedulers, isLoading: schedulersLoading } = useCollection<Scheduler>(schedulersQuery);

    const isLoading = isUserLoading || schedulersLoading;

    const handleDeleteClick = (scheduler: Scheduler) => {
        setSelectedScheduler(scheduler);
        setDeleteDialogOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!firestore || !selectedScheduler) return;

        setDeletePending(true);
        const schedulerRef = doc(firestore, `teams/${teamId}/schedulers/${selectedScheduler.id}`);
        
        try {
            await deleteDocumentNonBlocking(schedulerRef);
            toast({
                title: "Scheduler Deleted",
                description: `The scheduler "${selectedScheduler.name}" has been deleted.`,
            });
            setDeleteDialogOpen(false);
            setSelectedScheduler(null);
        } catch (error) {
            console.error("Error deleting scheduler: ", error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Could not delete the scheduler. Please try again.'
            });
        } finally {
            setDeletePending(false);
        }
    };


    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Schedulers</h1>
                    <p className="text-muted-foreground">Manage and monitor your cron jobs.</p>
                </div>
                <Button onClick={() => setCreateDialogOpen(true)}>
                    <PlusCircle className="w-4 h-4 mr-2" />
                    New Scheduler
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Your Schedulers</CardTitle>
                    <CardDescription>A list of all the scheduled jobs in your account.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Schedule</TableHead>
                                <TableHead>Target URL</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                <>
                                    <TableRow>
                                        <TableCell><Skeleton className="h-4 w-[150px]" /></TableCell>
                                        <TableCell><Skeleton className="h-4 w-[100px]" /></TableCell>
                                        <TableCell><Skeleton className="h-4 w-[250px]" /></TableCell>
                                        <TableCell><Skeleton className="h-4 w-[80px]" /></TableCell>
                                        <TableCell><Skeleton className="h-8 w-8 rounded-full" /></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell><Skeleton className="h-4 w-[120px]" /></TableCell>
                                        <TableCell><Skeleton className="h-4 w-[120px]" /></TableCell>
                                        <TableCell><Skeleton className="h-4 w-[200px]" /></TableCell>
                                        <TableCell><Skeleton className="h-4 w-[80px]" /></TableCell>
                                        <TableCell><Skeleton className="h-8 w-8 rounded-full" /></TableCell>
                                    </TableRow>
                                </>
                            ) : schedulers && schedulers.length > 0 ? (
                                schedulers.map((scheduler) => (
                                    <TableRow key={scheduler.id} className="hover:bg-muted/50 transition-colors">
                                        <TableCell className="font-medium">{scheduler.name}</TableCell>
                                        <TableCell>{scheduler.schedule}</TableCell>
                                        <TableCell className="text-muted-foreground">{scheduler.targetUrl}</TableCell>
                                        <TableCell>
                                            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-500/20 text-green-700 dark:text-green-400">
                                                Active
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
                                                    <DropdownMenuItem>Pause</DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        className="text-destructive"
                                                        onClick={() => handleDeleteClick(scheduler)}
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
                                    <TableCell colSpan={5} className="h-48 text-center">
                                        <div className="flex flex-col items-center gap-4">
                                            <Clock className="w-12 h-12 text-muted-foreground/50" />
                                            <h3 className="text-xl font-semibold">No schedulers yet</h3>
                                            <p className="text-muted-foreground">Get started by creating your first scheduled job.</p>
                                            <Button size="sm" className="mt-2" onClick={() => setCreateDialogOpen(true)}>
                                                <PlusCircle className="w-4 h-4 mr-2" />
                                                New Scheduler
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <CreateSchedulerDialog open={isCreateDialogOpen} onOpenChange={setCreateDialogOpen} teamId={teamId} />
            <DeleteSchedulerDialog
                open={isDeleteDialogOpen}
                onOpenChange={setDeleteDialogOpen}
                onConfirm={handleDeleteConfirm}
                isPending={isDeletePending}
                schedulerName={selectedScheduler?.name}
            />
        </div>
    );
}
