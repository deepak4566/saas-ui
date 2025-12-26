import { mockSession, mockUser } from "./mocks";

export const authClient = {
	useSession: () => {
		return {
			data: mockSession,
			isPending: false,
			error: null,
		};
	},
	signIn: {
		email: async () => {
			return { data: mockSession, error: null };
		},
        social: async () => {
            return { data: { url: "/" }, error: null };
        }
	},
	signOut: async () => {
		return { data: true, error: null };
	},
    signUp: {
        email: async () => {
            return { data: mockSession, error: null };
        }
    },
    organization: {
        list: {
            useQuery: () => {
                return {
                    data: [],
                    isPending: false,
                    error: null
                }
            }
        },
        create: async () => {
            return { data: {}, error: null };
        },
        update: async () => {
            return { data: {}, error: null };
        },
        delete: async () => {
            return { data: {}, error: null };
        }
    }
};
