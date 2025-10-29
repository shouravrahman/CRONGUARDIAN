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
import { useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

const monitorFormSchema = z.object({
  name: z.string().min(1, 'Please enter a name for the monitor.'),
  expectedInterval: z.string().min(1, 'Please provide a schedule or interval.'),
  alertThreshold: z.coerce.number().min(0, 'Alert threshold must be a positive number.'),
  alertChannels: z.string().min(1, 'Please provide at least one alert channel (e.g., email@example.com).')
});

type MonitorFormValues = z.infer<typeof monitorFormSchema>;

interface CreateMonitorDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teamId: string;
  schedulerId: string;
}

export function CreateMonitorDialog({ open, onOpenChange, teamId, schedulerId }: CreateMonitorDialogProps) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<MonitorFormValues>({
    resolver: zodResolver(monitorFormSchema),
    defaultValues: {
      name: '',
      expectedInterval: '*/5 * * * *',
      alertThreshold: 30,
      alertChannels: '',
    },
  });

  const handleClose = (isOpen: boolean) => {
    if (isSubmitting) return;
    onOpenChange(isOpen);
    if (!isOpen) {
        form.reset();
    }
  }

  async function onSubmit(values: MonitorFormValues) {
    if (!firestore || !teamId || !schedulerId) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Could not create monitor. Invalid context.'
        });
        return;
    }
    setIsSubmitting(true);

    const newMonitor = {
      id: uuidv4(),
      teamId,
      schedulerId,
      name: values.name,
      expectedInterval: values.expectedInterval,
      alertThreshold: values.alertThreshold,
      alertChannels: values.alertChannels.split(',').map(s => s.trim()).filter(Boolean),
    };
    
    const monitorsRef = collection(firestore, `teams/${teamId}/schedulers/${schedulerId}/monitors`);

    try {
        await addDocumentNonBlocking(monitorsRef, newMonitor);
        toast({
            title: 'Monitor Created',
            description: `The monitor "${values.name}" has been created successfully.`,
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
          <DialogTitle>Create New Monitor</DialogTitle>
          <DialogDescription>
            Configure a new health check for your job. We'll alert you if it doesn't run on time.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Monitor Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. 'Nightly Database Backup'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="expectedInterval"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Expected Interval (Cron Expression)</FormLabel>
                  <FormControl>
                    <Input placeholder="@daily" {...field} />
                  </FormControl>
                  <FormDescription>
                    How often do you expect this job to run?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="alertThreshold"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alert Threshold (seconds)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="30" {...field} />
                  </FormControl>
                   <FormDescription>
                    We'll alert you if the job runs longer than this many seconds.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="alertChannels"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alert Channels</FormLabel>
                  <FormControl>
                    <Textarea placeholder='email@example.com, another@example.com' {...field} />
                  </FormControl>
                   <FormDescription>A comma-separated list of email addresses for notifications.</FormDescription>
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
                Create Monitor
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
