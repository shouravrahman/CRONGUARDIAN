import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text,
  Section,
  Row,
  Column,
  Button,
} from '@react-email/components';
import * as React from 'react';

interface AlertEmailProps {
  jobName: string;
  monitorName: string;
  failureReason: string;
  timestamp: Date;
}

export const AlertEmail = ({
  jobName,
  monitorName,
  failureReason,
  timestamp,
}: AlertEmailProps) => {
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(timestamp);

  return (
    <Html>
      <Head />
      <Preview>CronGuardian Alert: Job '{jobName}' has failed.</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Job Failure Alert</Heading>
          <Text style={text}>
            We're notifying you that a job you are monitoring has failed to
            execute successfully.
          </Text>

          <Section style={detailsSection}>
            <Row>
              <Column style={label}>Job Name</Column>
              <Column style={value}>{jobName}</Column>
            </Row>
            <Row>
              <Column style={label}>Monitor</Column>
              <Column style={value}>{monitorName}</Column>
            </Row>
            <Row>
              <Column style={label}>Timestamp</Column>
              <Column style={value}>{formattedDate}</Column>
            </Row>
             <Row>
              <Column style={label}>Reason</Column>
              <Column style={value}>{failureReason}</Column>
            </Row>
          </Section>

          <Text style={text}>
            Please review the job's logs and configuration to diagnose the
            issue.
          </Text>

          <Section style={buttonContainer}>
            <Button style={button} href={`/dashboard/schedulers`}>
              View Schedulers
            </Button>
          </Section>

          <Text style={footer}>
            CronGuardian LLC. &bull; Keeping watch over your jobs.
          </Text>
        </Container>
      </Body>
    </Html>
  );
};

export default AlertEmail;

const main = {
  backgroundColor: '#f6f9fc',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
  border: '1px solid #e6ebf1',
  borderRadius: '8px'
};

const h1 = {
  color: '#1d232c',
  fontSize: '24px',
  fontWeight: 'bold',
  textAlign: 'center' as const,
  margin: '30px 0',
};

const text = {
  color: '#3c4858',
  fontSize: '14px',
  lineHeight: '24px',
  padding: '0 20px',
};

const detailsSection = {
  padding: '20px 20px',
  margin: '20px 20px 0 20px',
  backgroundColor: '#f6f9fc',
  borderRadius: '4px',
};

const label = {
  color: '#5e6a7d',
  fontSize: '12px',
  fontWeight: 'bold',
  width: '100px',
};

const value = {
  color: '#1d232c',
  fontSize: '14px',
};

const buttonContainer = {
  textAlign: 'center' as const,
  marginTop: '32px',
};

const button = {
  backgroundColor: '#007bff',
  color: '#ffffff',
  padding: '12px 24px',
  borderRadius: '6px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold',
};

const footer = {
  color: '#8898aa',
  fontSize: '12px',
  lineHeight: '16px',
  textAlign: 'center' as const,
  marginTop: '32px',
};
