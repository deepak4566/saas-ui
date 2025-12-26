export const mockUser = {
	id: "user-1",
	email: "demo@example.com",
	name: "Demo User",
	image: "https://avatars.githubusercontent.com/u/12345678?v=4",
	emailVerified: true,
	role: "admin",
	createdAt: new Date(),
	updatedAt: new Date(),
};

export const mockSession = {
	session: {
		id: "session-1",
		userId: "user-1",
		expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
		token: "mock-token",
		createdAt: new Date(),
		updatedAt: new Date(),
		ipAddress: "127.0.0.1",
		userAgent: "Mozilla/5.0",
	},
	user: mockUser,
};

export const mockOrganization = {
	id: "org-1",
	name: "Demo Organization",
	slug: "demo-org",
	logo: null,
	metadata: {},
	createdAt: new Date(),
	updatedAt: new Date(),
};

export const mockOrganizationList = [mockOrganization];

export const mockUserAccounts = [];
export const mockUserPasskeys = [];
