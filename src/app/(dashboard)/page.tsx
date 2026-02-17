import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to your project.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'Total Users', value: '0', description: 'No users yet' },
          { title: 'Active Now', value: '0', description: 'Real-time count' },
          { title: 'Revenue', value: '$0', description: 'This month' },
          { title: 'Growth', value: '0%', description: 'vs last month' },
        ].map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="pb-2">
              <CardDescription>{stat.title}</CardDescription>
              <CardTitle className="text-3xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Getting Started</CardTitle>
          <CardDescription>Your project is ready. Here&apos;s what to do next.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>1. Run the <code className="rounded bg-muted px-1 py-0.5">/project-setup</code> skill to configure your project</p>
          <p>2. Select a dashboard layout (SaaS, Analytics, E-commerce, or keep Minimal)</p>
          <p>3. Import recommended Cursor skills</p>
          <p>4. Start building with <code className="rounded bg-muted px-1 py-0.5">/feature-build</code></p>
        </CardContent>
      </Card>
    </div>
  );
}
