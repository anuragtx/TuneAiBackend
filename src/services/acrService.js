import fs from "fs";
import crypto from "crypto";
import axios from "axios";
import FormData from "form-data";

const host = process.env.ACR_HOST;
const accessKey = process.env.ACR_ACCESS_KEY;
const accessSecret = process.env.ACR_ACCESS_SECRET;

const buildRequest = (filePath, dataType) => {
  const httpMethod = "POST";
  const httpUri = "/v1/identify";
  const signatureVersion = "1";
  const timestamp = Math.floor(Date.now() / 1000);

  const stringToSign = [httpMethod, httpUri, accessKey, dataType, signatureVersion, timestamp].join("\n");
  const signature = crypto
    .createHmac("sha1", accessSecret)
    .update(Buffer.from(stringToSign, "utf-8"))
    .digest("base64");

  const form = new FormData();
  form.append("access_key", accessKey);
  form.append("data_type", dataType);
  form.append("signature_version", signatureVersion);
  form.append("signature", signature);
  form.append("sample", fs.createReadStream(filePath));
  form.append("timestamp", timestamp);

  return form;
};

export const recognizeAudio = async (filePath) => {
  const form = buildRequest(filePath, "audio");
  const response = await axios.post(`https://${host}/v1/identify`, form, {
    headers: form.getHeaders(),
  });
  return response.data;
};

export const recognizeHumming = async (filePath) => {
  const form = buildRequest(filePath, "humming");
  const response = await axios.post(`https://${host}/v1/identify`, form, {
    headers: form.getHeaders(),
  });
  return response.data;
};
