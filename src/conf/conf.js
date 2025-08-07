const conf = {
  appwriteURL: String(import.meta.env.VITE_APPWRITE_URL || import.meta.env.REACT_APP_APPWRITE_URL || "https://fra.cloud.appwrite.io/v1"),
  appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID || import.meta.env.REACT_APP_APPWRITE_PROJECT_ID || "688f1705001bc5913fe2"),
  appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE_ID || import.meta.env.REACT_APP_APPWRITE_DATABASE_ID || "688f19b9002c610d2a8f"),
  appwriteCollectionId: String(import.meta.env.VITE_APPWRITE_COLLECTION_ID || import.meta.env.REACT_APP_APPWRITE_COLLECTION_ID || "688f19d00034262b965b"),
  appwriteBucketId: String(import.meta.env.VITE_APPWRITE_BUCKET_ID || import.meta.env.REACT_APP_APPWRITE_BUCKET_ID || "688fbe82001829cb1598")
}

export default conf;