export type Organization = {
	id: string;
	name: string;
	slug: string;
	logo?: string | null;
	metadata?: Record<string, any>;
	createdAt: Date;
	updatedAt: Date;
};

export type Session = {
	id: string;
	userId: string;
	expiresAt: Date;
	token: string;
	createdAt: Date;
	updatedAt: Date;
	ipAddress?: string | null;
	userAgent?: string | null;
};

export type ActiveOrganization = Organization;

export type OrganizationMemberRole = "owner" | "admin" | "member";

export type OrganizationMetadata = Record<string, any>;
