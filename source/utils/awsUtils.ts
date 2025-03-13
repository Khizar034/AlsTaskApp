import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import {AWS_ACCESS_KEY_ID,AWS_SECRET_ACCESS_KEY,AWS_REGION,S3_BUCKET_NAME } from '@env';
import RNFS from "react-native-fs";
import * as mime from "react-native-mime-types";
import uuid from "react-native-uuid";

// AWS S3 Configuration
const S3_BUCKET = S3_BUCKET_NAME;
const REGION = AWS_REGION;
const ACCESS_KEY = AWS_ACCESS_KEY_ID;
const SECRET_KEY = AWS_SECRET_ACCESS_KEY;

// Initialize S3 Client
const s3 = new S3Client({
  region: REGION,
  credentials: {
    accessKeyId: ACCESS_KEY,
    secretAccessKey: SECRET_KEY,
  },
});

interface S3UploadResponse {
    success: boolean;
    url?: string;
    error?: string;
  }
  
  const uploadImageToS3 = async (
    fileUri: string,
    userId: string
  ): Promise<S3UploadResponse> => {
    try {
      if (!fileUri || !userId) {
        throw new Error("Invalid file path or user ID.");
      }
  
      // Generate a unique file name
      const uniqueId = uuid.v4() as string;
      const fileExtension = fileUri.split(".").pop() || "jpg"; // Default to jpg if no extension found
      const fileName = `${uniqueId}.${fileExtension}`;
  
      // Define S3 Path (userId folder)
      const s3Key = `${userId}/${fileName}`;
  
      // Get MIME type
      const mimeType = mime.lookup(fileUri) || "image/jpeg";
  
      // Read file as binary (RNFS reads files as base64 by default)
      const fileBuffer = await RNFS.readFile(fileUri, "base64");
  
      // Convert Base64 to Buffer
      const buffer = Buffer.from(fileBuffer, "base64");
  
      // Upload command
      const uploadParams = {
        Bucket: S3_BUCKET,
        Key: s3Key,
        Body: buffer,
        ContentType: mimeType,
      };
  
      // Upload to S3
      const command = new PutObjectCommand(uploadParams);
      await s3.send(command);
  
      // Construct file URL
      const fileUrl = `https://${S3_BUCKET}.s3.${REGION}.amazonaws.com/${s3Key}`;
  
      console.log("File uploaded successfully:", fileUrl);
      return { success: true, url: fileUrl };
    } catch (error) {
      console.error("Upload failed:", error);
      return { success: false, error: (error as Error).message };
    }
  };

export default uploadImageToS3;
