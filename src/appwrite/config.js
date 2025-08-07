import { Client, Databases,Storage,Query } from "appwrite";
import conf from "../conf/conf.js";
export class Service{
    client = new Client()
    databases;
    bucket;
    constructor() {
        this.client.setEndpoint(conf.appwriteURL) // Your Appwrite endpoint
            .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }
    async getPost(slug) {
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            );
        } catch (error) {
            console.log("Appwrite error getting post:", error);
            throw error;
        }
    }
}