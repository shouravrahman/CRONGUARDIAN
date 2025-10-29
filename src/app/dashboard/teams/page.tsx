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

// Mock data, to be replaced with Firestore data
const teamMembers = [
    { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'Owner', avatar: 'https://picsum.photos/seed/4/32/32' },
    { id: '2', name: 'Bob Williams', email: 'bob@example.com', role: 'Admin', avatar: 'https://picsum.photos/seed/5/32/32' },
    { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'Member', avatar: 'https://picsum.photos/seed/6/32/32' },
    { id: '4', name: 'Diana Prince', email: 'diana@example.com', role: 'Member', avatar: 'https://picsum.photos/seed/7/32/32' },
];

export default function TeamsPage() {

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Teams</h1>
                    <p className="text-muted-foreground">Manage your team members and their permissions.</p>
                </div>
                <Button>
                    <PlusCircle className="w-4 h-4 mr-2" />
                    Invite Member
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Team Members</CardTitle>
                    <CardDescription>A list of all the members in your team.</CardDescription>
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
                           {teamMembers.length > 0 ? (
                                teamMembers.map((member) => (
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
                                            <Badge variant={member.role === 'Owner' ? 'default' : 'secondary'}>
                                                {member.role}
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
                                                    >
                                                        <Trash2 className="w-4 h-4 mr-2" />
                                                        Remove
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={3} className="h-48 text-center">
                                        <div className="flex flex-col items-center gap-4">
                                            <Users className="w-12 h-12 text-muted-foreground/50" />
                                            <h3 className="text-xl font-semibold">No team members yet</h3>
                                            <p className="text-muted-foreground">Get started by inviting your first team member.</p>
                                            <Button size="sm" className="mt-2">
                                                <PlusCircle className="w-4 h-4 mr-2" />
                                                Invite Member
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
