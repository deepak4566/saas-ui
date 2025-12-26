import { getBaseUrl } from "@repo/utils";

const mockResponse = (data: any) => ({
    json: async () => data,
    ok: true,
    status: 200
});

export const apiClient = {
    payments: {
        purchases: {
            $get: async (args?: any) => mockResponse([])
        },
        "create-customer-portal-link": {
            $post: async (args?: any) => mockResponse({ url: "#" })
        },
        "create-checkout-link": {
            $post: async (args?: any) => mockResponse({ url: "#" })
        }
    },
    uploads: {
        "signed-upload-url": {
            $post: async (args?: any) => mockResponse({ url: "#", fields: {} })
        }
    },
    organizations: {
        "generate-slug": {
            $get: async (args?: any) => mockResponse({ slug: "demo-slug" })
        }
    },
    admin: {
        users: {
            $get: async (args?: any) => mockResponse({ users: [], total: 0 })
        },
        organizations: {
            $get: async (args?: any) => mockResponse({ organizations: [], total: 0 })
        }
    },
    ai: {
        chats: {
            $get: async (args?: any) => mockResponse([]),
            $post: async (args?: any) => mockResponse({ id: "chat-1" }),
            ":id": {
                $get: async (args?: any) => mockResponse({ id: "chat-1", messages: [] }),
                $put: async (args?: any) => mockResponse({}),
                $delete: async (args?: any) => mockResponse({})
            }
        }
    },
    newsletter: {
        signup: {
            $post: async (args?: any) => mockResponse({})
        }
    },
    contact: {
        $post: async (args?: any) => mockResponse({})
    }
};
