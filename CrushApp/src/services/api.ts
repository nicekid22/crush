import axios from 'axios';
import * as ImageManipulator from 'expo-image-manipulator';
import { config } from '../constants/config';
import { AnalyzeRequest, AnalyzeResponse } from '../types';

export const analyzePhoto = async (
  imageUri: string,
  context: string,
  tone: string
): Promise<AnalyzeResponse> => {
  try {
    // Compresser l'image
    const manipResult = await ImageManipulator.manipulateAsync(
      imageUri,
      [{ resize: { width: config.MAX_IMAGE_WIDTH } }],
      {
        compress: config.IMAGE_COMPRESSION_QUALITY,
        format: ImageManipulator.SaveFormat.JPEG,
        base64: true,
      }
    );

    const response = await axios.post<AnalyzeResponse>(
      `${config.API_URL}/analyze`,
      {
        image: `data:image/jpeg;base64,${manipResult.base64}`,
        context,
        tone,
      },
      { timeout: config.ANALYZE_TIMEOUT }
    );

    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const checkHealth = async (): Promise<boolean> => {
  try {
    const response = await axios.get(`${config.API_URL}/health`, { timeout: config.HEALTH_CHECK_TIMEOUT });
    return response.data.status === 'healthy';
  } catch {
    return false;
  }
};