import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import emailjs from '@emailjs/browser';
import { Bio } from '../../data/constants';
import { Button, Section, SectionTitle } from '../common/ui';

const Layout = styled(Section)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
  gap: 56px;
  align-items: start;
  @media (max-width: 820px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
`;

const Intro = styled.p`
  max-width: 44ch;
  margin-top: 12px;
  color: var(--muted);
  a {
    color: var(--accent);
    text-underline-offset: 4px;
  }
  & + & {
    margin-top: 10px;
  }
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  padding: 28px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--surface);
  @media (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
    padding: 20px;
  }
`;

const Field = styled.label`
  display: block;
  font-size: 15px;
  font-weight: 600;
  grid-column: ${({ $wide }) => ($wide ? '1 / -1' : 'auto')};
  small {
    color: var(--muted);
    font-size: 14px;
    font-weight: 400;
  }
  input,
  textarea {
    display: block;
    width: 100%;
    margin-top: 6px;
    padding: 11px 13px;
    border: 1px solid var(--border);
    border-radius: 9px;
    background: var(--bg);
    font-size: 16px;
    font-weight: 400;
  }
  textarea {
    min-height: 140px;
    resize: vertical;
  }
`;

const Submit = styled.div`
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
`;

const Result = styled.p`
  flex: 1 1 240px;
  color: ${({ $failed }) => ($failed ? 'var(--bad)' : 'var(--good)')};
  font-weight: 500;
  line-height: 1.4;
`;

const Contact = () => {
  // idle, sending, sent, or failed
  const [status, setStatus] = useState('idle');
  const form = useRef();

  const sendEmail = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      await emailjs.sendForm('service_ytd8xw7', 'template_v2474xi', form.current, '2IRsilF-WjGz_Wj5K');
      form.current.reset();
      setStatus('sent');
    } catch (error) {
      setStatus('failed');
    }
  };

  return (
    <Layout id="contactme">
      <div>
        <SectionTitle>Contact me</SectionTitle>
        <Intro>
          Have a role, a project, or a question? Send me a message and I'll get back to you as soon as possible.
        </Intro>
        <Intro>
          You can also reach me on <a href={Bio.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>.
        </Intro>
      </div>
      <Form ref={form} onSubmit={sendEmail}>
        <Field>Name<input name="user_name" autoComplete="name" required /></Field>
        <Field>Email<input name="user_email" type="email" autoComplete="email" required /></Field>
        <Field>Subject<input name="subject" required /></Field>
        <Field>Phone <small>(optional)</small><input name="user_number" type="tel" autoComplete="tel" /></Field>
        <Field $wide>Message<textarea name="message" required /></Field>
        <Submit>
          <Button $primary type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </Button>
          <Result role="status" $failed={status === 'failed'}>
            {status === 'sent' && 'Message sent. Thank you!'}
            {status === 'failed' && "Your message wasn't sent. Try again, or message me on LinkedIn."}
          </Result>
        </Submit>
      </Form>
    </Layout>
  );
};

export default Contact;
