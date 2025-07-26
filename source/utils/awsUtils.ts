import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import {AWS_ACCESS_KEY_ID,AWS_SECRET_ACCESS_KEY,AWS_REGION,S3_BUCKET_NAME } from '@env';
import RNFS from "react-native-fs";
import * as mime from "react-native-mime-types";

import { Buffer } from 'buffer';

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


  const generateUniqueId = (): string => {
    return `${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
  };
  
  
  const uploadImageToS3 = async (
    fileUri: string,
    userId: string
  ): Promise<S3UploadResponse> => {
    try {
      if (!fileUri || !userId) {
        throw new Error("Invalid file path or user ID.");
      }
  
      let base64Data: string;
      let fileExtension = "jpg"; // default extension
  
      // Check if the fileUri is a data URI
      if (fileUri.startsWith("data:")) {
        // Extract the MIME type and base64 data using a regex
        const matches = fileUri.match(/^data:(.+);base64,(.*)$/);
        if (!matches || matches.length !== 3) {
          throw new Error("Invalid data URI.");
        }
        const mimeType = matches[1];
        base64Data = matches[2];
  
        // Determine file extension based on MIME type
        if (mimeType === "image/png") fileExtension = "png";
        else if (mimeType === "image/jpeg") fileExtension = "jpg";
      } else {
        // If it's a normal file path, read the file as base64
        fileExtension = fileUri.split(".").pop() || "jpg";
        base64Data = await RNFS.readFile(fileUri, "base64");
      }
  
      // Generate a unique file name using the custom generator
      const uniqueId = generateUniqueId();
      const fileName = `${uniqueId}.${fileExtension}`;
  
      // Define S3 Path (userId folder)
      const s3Key = `${userId}/${fileName}`;
  
      // Lookup the MIME type (or set a default)
      const mimeType = mime.lookup(fileExtension) || "image/jpeg";
  
      // Convert Base64 to Buffer
      const buffer = Buffer.from(base64Data, "base64");
  
      // Set up the upload parameters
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
