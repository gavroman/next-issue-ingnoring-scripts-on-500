import {ClientComponent} from '@/components/ClientComponent';
import Link from 'next/link';

export default async function Home({searchParams}: {searchParams: Promise<{error: string}>}) {
  const {error} = await searchParams;
  if (error) {
    throw new Error('Test error');
  }

  return (
    <div>
      <h1>Hello World</h1>
      <ClientComponent />
      <Link href="?error=1">Link to error page</Link>
    </div>
  );
}
