import CapsuleApp from '@/components/capsule-app';
export const metadata = { robots: { index: false, follow: false } };
export default function AdminPage() {
  return <CapsuleApp page="admin" />;
}
