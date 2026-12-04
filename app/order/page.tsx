import { redirect } from 'next/navigation';
export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string }>;
}) {
  const { theme } = await searchParams;
  redirect(theme === 'sahabat' ? '/orders?theme=sahabat' : '/orders');
}
