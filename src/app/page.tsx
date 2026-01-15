import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/joes-plumbing');
  return null;
}
