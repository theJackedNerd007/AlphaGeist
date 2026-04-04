/**
 * api.js — Centralised Axios API client for the Geopolitical Trading app.
 * All calls to the Node.js backend go through this module.
 */
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  timeout: 35000,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Send a news string to the AI analysis pipeline.
 * @param {string} news       - Geopolitical headline / description
 * @param {string} [context]  - Optional extra market context
 * @returns {Promise<object>} - Saved insight document from MongoDB
 */
export const analyzeNews = async (news, context = '') => {
  const { data } = await api.post('/analyze', { news, context });
  return data;
};

/**
 * Fetch paginated list of stored insights.
 * @param {number} [limit] - Max records (default 20)
 * @param {number} [page]  - Page number (default 1)
 */
export const fetchInsights = async (limit = 20, page = 1) => {
  const { data } = await api.get('/insights', { params: { limit, page } });
  return data;
};

/**
 * Fetch a single insight by MongoDB ObjectId.
 * @param {string} id
 */
export const fetchInsightById = async (id) => {
  const { data } = await api.get(`/insights/${id}`);
  return data;
};

/**
 * Delete an insight by id.
 * @param {string} id
 */
export const deleteInsight = async (id) => {
  const { data } = await api.delete(`/insights/${id}`);
  return data;
};

export default api;
