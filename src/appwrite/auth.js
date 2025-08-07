import { Client, Account, ID } from "appwrite";
import conf from "../conf/conf.js";

export class AuthService {
    client = new Client();
    account;
    
    constructor() {
        try {
            this.client
                .setEndpoint(conf.appwriteURL)
                .setProject(conf.appwriteProjectId);
            this.account = new Account(this.client);
            
            // Debug: Log the available methods
            console.log("Appwrite Account methods:", Object.getOwnPropertyNames(Object.getPrototypeOf(this.account)));
        } catch (error) {
            console.error("Error initializing Appwrite client:", error);
            throw error;
        }
    }

    // Regular email/password registration
    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if (userAccount) {
                return this.login({ email, password });
            } else {
                throw new Error("Account creation failed");
            }
        } catch (error) {
            console.error("Error creating account:", error);
            
            // Handle specific Appwrite errors with user-friendly messages
            if (error.code === 409 || error.message.includes("already exists")) {
                throw new Error("An account with this email already exists. Please try logging in instead.");
            } else if (error.code === 400) {
                throw new Error("Invalid email or password format. Please check your input.");
            } else if (error.message.includes("password")) {
                throw new Error("Password must be at least 8 characters long.");
            } else {
                throw new Error(error.message || "Failed to create account. Please try again.");
            }
        }
    }

    // Regular email/password login
    async login({ email, password }) {
        try {
            // Try the new method name first
            if (typeof this.account.createEmailPasswordSession === 'function') {
                const session = await this.account.createEmailPasswordSession(email, password);
                return session;
            }
            // Fallback to older method names
            else if (typeof this.account.createEmailSession === 'function') {
                const session = await this.account.createEmailSession(email, password);
                return session;
            }
            // Try another possible method name
            else if (typeof this.account.createSession === 'function') {
                const session = await this.account.createSession(email, password);
                return session;
            }
            else {
                throw new Error("No suitable login method found in Appwrite Account");
            }
        } catch (error) {
            console.error("Auth Service - Login failed:", error.message);
            
            // ALWAYS throw an error - no matter what
            let errorMessage = "Invalid email or password. Please check your credentials and try again.";
            
            // Handle specific Appwrite errors with user-friendly messages
            if (error.code === 401) {
                errorMessage = "Invalid email or password. Please check your credentials and try again.";
            } else if (error.code === 429) {
                errorMessage = "Too many login attempts. Please try again later.";
            } else if (error.message && (
                error.message.includes("Invalid credentials") || 
                error.message.includes("Invalid email") || 
                error.message.includes("Invalid password") ||
                error.message.includes("user (role: guests) missing scope") ||
                error.message.includes("Invalid `email` param") ||
                error.message.includes("Invalid `password` param")
            )) {
                errorMessage = "Invalid email or password. Please check your credentials and try again.";
            } else if (error.type === 'user_invalid_credentials') {
                errorMessage = "Invalid email or password. Please check your credentials and try again.";
            } else {
                // For any other error, show a generic message but log the details
                console.error("Auth Service - Unexpected login error:", { code: error.code, type: error.type });
                errorMessage = "Login failed. Please check your credentials and try again.";
            }
            
            throw new Error(errorMessage);
        }
    }

    // Google OAuth login
    async loginWithGoogle() {
        try {
            // Create OAuth2 session with Google
            this.account.createOAuth2Session(
                'google',
                `${window.location.origin}/dashboard`, // Success redirect
                `${window.location.origin}/login`,     // Failure redirect
            );
        } catch (error) {
            console.error("Error with Google login:", error);
            throw new Error("Failed to initialize Google login. Please try again.");
        }
    }

    // Get current user (works for both regular and OAuth users)
    async getCurrentUser() {
        try {
            const user = await this.account.get();
            return user;
        } catch (error) {
            console.error("Error getting current user:", error);
            throw error;
        }
    }

    // Logout (works for both regular and OAuth users)
    async logout() {
        try {
            await this.account.deleteSessions();
        } catch (error) {
            console.error("Error logging out:", error);
            // Don't throw logout errors as they're not critical
            // User might already be logged out
        }
    }

    // Update password for existing user (useful for Google OAuth users)
    async updatePassword({ password, oldPassword = null }) {
        try {
            if (oldPassword) {
                // If user has an existing password
                await this.account.updatePassword(password, oldPassword);
            } else {
                // For Google OAuth users who don't have a password yet
                await this.account.updatePassword(password);
            }
            return { success: true };
        } catch (error) {
            console.error("Error updating password:", error);
            throw new Error(error.message || "Failed to update password. Please try again.");
        }
    }

    // Check if user is logged in
    async isLoggedIn() {
        try {
            const user = await this.getCurrentUser();
            return !!user;
        } catch {
            return false;
        }
    }
}

const authService = new AuthService();
export default authService;
