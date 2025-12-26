export const createPurchasesHelper = (purchases: any[], config: any) => {
    return {
        hasActivePlan: true,
        isPlanActive: (planId: string) => true,
        getPlan: (planId: string) => ({ id: planId, name: "Pro" }),
        activePlan: { id: "pro", name: "Pro" },
    };
};
