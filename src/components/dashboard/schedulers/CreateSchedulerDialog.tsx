'use client';

import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { v4 as uuidv4 } from 'uuid';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const schedulerFormSchema = z.object({
  name: z.string().min(1, 'Please enter a name for the scheduler.'),
  schedule: z.string().min(1, 'Please provide a cron expression or interval.'),
  targetUrl: z.string().url('Please enter a valid URL.'),
  httpMethod: z.enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']).default('GET'),
  headers: z.string().optional(),
  payload: z.string().optional(),
});

type SchedulerFormValues = z.infer<typeof schedulerFormSchema>;

interface CreateSchedulerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teamId: string;
}

export function CreateSchedulerDialog({ open, onOpenChange, teamId }: CreateSchedulerDialogProps) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<SchedulerFormValues>({
    resolver: zodResolver(schedulerFormSchema),
    defaultValues: {
      name: '',
      schedule: '*/5 * * * *',
      targetUrl: '',
      httpMethod: 'GET',
      headers: '',
      payload: '',
    },
  });

  const handleClose = (isOpen: boolean) => {
    if (isSubmitting) return;
    onOpenChange(isOpen);
    if (!isOpen) {
        form.reset();
    }
  }

  async function onSubmit(values: SchedulerFormValues) {
    if (!firestore || !teamId) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Could not create scheduler. Invalid context.'
        });
        return;
    }
    setIsSubmitting(true);

    const newScheduler = {
      ...values,
      id: uuidv4(),
      teamId: teamId,
    };
    
    const schedulersRef = collection(firestore, `teams/${teamId}/schedulers`);

    try {
        await addDocumentNonBlocking(schedulersRef, newScheduler);
        toast({
            title: 'Scheduler Created',
            description: `The scheduler "${values.name}" has been created successfully.`,
        });
        form.reset();
        onOpenChange(false);
    } catch (error) {
        console.error(error);
        toast({
            variant: 'destructive',
            title: 'Uh oh! Something went wrong.',
            description: 'There was a problem with your request.',
        });
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Create New Scheduler</DialogTitle>
          <DialogDescription>
            Configure a new job to be scheduled. We'll send an HTTP request to your target URL based on the schedule you define.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Scheduler Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. 'Daily Cleanup Job'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="schedule"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Schedule (Cron Expression)</FormLabel>
                  <FormControl>
                    <Input placeholder="*/5 * * * *" {...field} />
                  </FormControl>
                  <FormDescription>
                    You can use a standard cron expression or simple time intervals like '@daily'.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="targetUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://api.example.com/run-job" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="httpMethod"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>HTTP Method</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a method" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="GET">GET</SelectItem>
                      <SelectItem value="POST">POST</SelectItem>
                      <SelectItem value="PUT">PUT</SelectItem>
                      <SelectItem value="DELETE">DELETE</SelectItem>
                      <SelectItem value="PATCH">PATCH</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="headers"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Headers (JSON)</FormLabel>
                  <FormControl>
                    <Textarea placeholder='{ "Authorization": "Bearer YOUR_TOKEN" }' {...field} />
                  </FormControl>
                  <FormDescription>Enter HTTP headers as a JSON object.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="payload"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Payload (JSON)</FormLabel>
                  <FormControl>
                    <Textarea placeholder='{ "key": "value" }' {...field} />
                  </FormControl>
                   <FormDescription>The HTTP body payload for POST, PUT, or PATCH requests.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => handleClose(false)} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                 {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Scheduler
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
