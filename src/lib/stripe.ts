import { loadStripe } from "@stripe/stripe-js";

// Initialize Stripe instance lazily using environment publishable key
const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || "";

export const stripePromise = stripePublishableKey ? loadStripe(stripePublishableKey) : null;
