import CapsuleApp from '@/components/capsule-app';
export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string }>;
}) {
  const { theme } = await searchParams;
  return <CapsuleApp page="form" initialTheme={theme === 'sahabat' ? 'sahabat' : 'pasangan'} />;
}
