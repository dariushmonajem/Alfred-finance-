import { Card } from '../components/ui/Card';

export function ComingSoon({ title, note }: { title: string; note: string }) {
  return (
    <>
      <h1 className="mb-4 text-xl font-bold">{title}</h1>
      <Card>
        <p className="font-medium">به‌زودی</p>
        <p className="mt-1 text-sm text-muted">{note}</p>
      </Card>
    </>
  );
}
