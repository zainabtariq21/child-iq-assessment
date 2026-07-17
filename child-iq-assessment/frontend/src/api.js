import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000',   // ← no space, no trailing slash
});

export const loginStudent      = (data) => API.post('/student/', data);
export const submitAssessment  = (data) => API.post('/assess/', data);
export const fetchQuestions    = () => API.get('/questions/');
export const sendAnswer        = (studentId, payload) => 
                                 API.post(`/answer/?student_id=${studentId}`, payload);
export const getAssessments    = () => API.get('/assess/');
export const sendAutoScore = (payload) => API.post('/auto-score/', payload);
