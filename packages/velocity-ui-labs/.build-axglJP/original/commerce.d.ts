type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
};
type Line = {
    name: string;
    price: number;
    quantity: number;
};
type Plan = {
    name: string;
    monthly: number;
    annual: number;
    features: string[];
};
export declare function ProductBrowser({ products, onAdd }: {
    products: Product[];
    onAdd?: (product: Product) => void;
}): import("react").JSX.Element;
export declare function ProductConfigurator({ name, finishes, sizes, price, onAdd }: {
    name: string;
    finishes: string[];
    sizes: string[];
    price: number;
    onAdd: (finish: string, size: string, quantity: number) => void;
}): import("react").JSX.Element;
export declare function CheckoutSummary({ initialItems, deliveryFee, onCheckout }: {
    initialItems: Line[];
    deliveryFee: number;
    onCheckout: (items: Line[], delivery: boolean) => void;
}): import("react").JSX.Element;
export declare function OrderHistory({ initialItems }: {
    initialItems: Line[];
}): import("react").JSX.Element;
export declare function PlanComparison({ plans, onSelect }: {
    plans: Plan[];
    onSelect?: (name: string, annual: boolean) => void;
}): import("react").JSX.Element;
export declare function BillingPanel({ plans, methods, history, onConfirm }: {
    plans: {
        name: string;
        cost: number;
    }[];
    methods: string[];
    history: string[];
    onConfirm: (plan: string, method: string) => void;
}): import("react").JSX.Element;
export declare function TransactionSummary({ entries }: {
    entries: {
        name: string;
        category: string;
        amount: number;
    }[];
}): import("react").JSX.Element;
export declare function ReviewBoard({ initialReviews, onReview }: {
    initialReviews: {
        stars: number;
        body: string;
    }[];
    onReview?: (stars: number, body: string) => void;
}): import("react").JSX.Element;
export {};
