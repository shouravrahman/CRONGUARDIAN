'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Users, MoreHorizontal, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { useState } from "react";
import { CreateTeamDialog } from "@/components/dashboard/teams/CreateTeamDialog";
import { Skeleton } from "@/components/ui/skeleton";

// Assuming a Team structure based on backend.json
interface Team {
    id: string;
    name: string;
    userIds: string[];
}

// Mocked user details for display, will be fetched in a more complex app
const getMockedUserDetails = (userId: string) => ({
    id: userId,
    name: `User ${userId.substring(0,4)}`,
    email: `${userId.substring(0,4)}@example.com`,
    role: 'Member',
    avatar: `https://picsum.photos/seed/${userId}/32/32`
})

export default function TeamsPage() {
    const [isCreateTeamOpen, setCreateTeamOpen] = useState(false);
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    const teamsQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return query(collection(firestore, 'teams'), where('userIds', 'array-contains', user.uid));
    }, [firestore, user]);

    const { data: teams, isLoading: teamsLoading } = useCollection<Team>(teamsQuery);
    
    const isLoading = isUserLoading || teamsLoading;

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Teams</h1>
                    <p className="text-muted-foreground">Manage your team members and their permissions.</p>
                </div>
                <Button onClick={() => setCreateTeamOpen(true)}>
                    <PlusCircle className="w-4 h-4 mr-2" />
                    New Team
                </Button>
            </div>

            {isLoading ? (
                 <Card>
                    <CardHeader>
                        <Skeleton className="h-6 w-[200px]" />
                        <Skeleton className="h-4 w-[300px]" />
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Member</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead><span className="sr-only">Actions</span></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>
                                        <div className="flex items-center gap-4">
                                            <Skeleton className="h-10 w-10 rounded-full" />
                                            <div>
                                                <Skeleton className="h-4 w-[100px]" />
                                                <Skeleton className="h-3 w-[150px] mt-1" />
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell><Skeleton className="h-6 w-[60px] rounded-full" /></TableCell>
                                    <TableCell><Skeleton className="h-8 w-8 rounded-full" /></TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            ) : teams && teams.length > 0 ? (
                <div className="space-y-8">
                {teams.map(team => (
                    <Card key={team.id}>
                        <CardHeader>
                            <CardTitle>{team.name}</CardTitle>
                            <CardDescription>A list of all the members in the "{team.name}" team.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Member</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead><span className="sr-only">Actions</span></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                {team.userIds.map(userId => {
                                    const member = getMockedUserDetails(userId);
                                    return (
                                        <TableRow key={member.id} className="hover:bg-muted/50 transition-colors">
                                            <TableCell>
                                                <div className="flex items-center gap-4">
                                                    <Avatar>
                                                        <AvatarImage src={member.avatar} />
                                                        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                                    </Avatar>
                                                    <div>
                                                        <p className="font-medium">{member.name}</p>
                                                        <p className="text-sm text-muted-foreground">{member.email}</p>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant={member.id === user?.uid ? 'default' : 'secondary'}>
                                                    {member.id === user?.uid ? 'Owner' : 'Member'}
                                                </Badge>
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
                                                        <DropdownMenuItem>Change Role</DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            className="text-destructive"
                                                            disabled={member.id === user?.uid}
                                                        >
                                                            <Trash2 className="w-4 h-4 mr-2" />
                                                            Remove
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                ))}
                </div>
            ) : (
                 <Card>
                    <CardHeader>
                        <CardTitle>No Teams Found</CardTitle>
                        <CardDescription>You are not a member of any team yet.</CardDescription>
                    </CardHeader>
                    <CardContent className="h-48 flex flex-col items-center justify-center">
                        <div className="flex flex-col items-center gap-4 text-center">
                            <Users className="w-12 h-12 text-muted-foreground/50" />
                            <h3 className="text-xl font-semibold">Create your first team</h3>
                            <p className="text-muted-foreground">Get started by creating a team and inviting members.</p>
                            <Button size="sm" className="mt-2" onClick={() => setCreateTeamOpen(true)}>
                                <PlusCircle className="w-4 h-4 mr-2" />
                                New Team
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}
            <CreateTeamDialog open={isCreateTeamOpen} onOpenChange={setCreateTeamOpen} />
        </div>
    );
}
