import { Card } from "@ui/components/card";

export default function UserStart() {
	return (
		<div>
			<h1 className="text-2xl font-bold mb-4">Welcome, Demo User</h1>

			<Card className="mt-6">
				<div className="flex h-64 items-center justify-center p-8 text-foreground/60">
					Place your content here...
				</div>
			</Card>
		</div>
	);
}
