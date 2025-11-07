import { Configuration, PopupRequest, RedirectRequest, PublicClientApplication } from "@azure/msal-browser";

// MSAL configuration
export const msalConfig: Configuration = {
  auth: {
    clientId: import.meta.env.VITE_AZURE_CLIENT_ID, // Ensure this matches App.tsx
    authority: `https://login.microsoftonline.com/${import.meta.env.VITE_AZURE_TENANT_ID}`, // Ensures tenant ID from environment variable
    redirectUri: import.meta.env.VITE_AZURE_REDIRECT_URI || window.location.origin,
    navigateToLoginRequestUrl: false,
  },
  cache: {
    cacheLocation: "sessionStorage", // Chose sessionStorage for caching
    storeAuthStateInCookie: false, // Disabled storing auth state in cookies
  },
  system: {
    loggerOptions: {
      loggerCallback: (level, message, containsPii) => {
        if (containsPii) {
          return;
        }
        switch (level) {
          case 0: // Error level logging
            console.error(message);
            return;
          case 1: // Warning level logging
            console.warn(message);
            return;
          case 2: // Info level logging
            console.info(message);
            return;
          case 3: // Verbose level logging
            console.debug(message);
            return;
        }
      },
    },
  },
};

// Login request scopes and parameters
export const loginRequest: RedirectRequest = {
  scopes: ["User.Read", "profile", "openid", "email"], // Added essential scopes
  prompt: "select_account", // Prompt user to select account
};

// Token request scopes for acquiring tokens
export const tokenRequest: PopupRequest = {
  scopes: ["User.Read"], // Scope for reading user profile
  // forceRefresh: false,
};

// Graph API configuration
export const graphConfig = {
  graphMeEndpoint: "https://graph.microsoft.com/v1.0/me", // Endpoint for fetching authenticated user details
  graphUsersEndpoint: "https://graph.microsoft.com/v1.0/users", // Endpoint for fetching users
};

// Create and export the MSAL instance
export const msalInstance = new PublicClientApplication(msalConfig);