import api from "./axios";

export const enrollDoctor = (data) => api.post("/admin/enroll/doctor", data);

export const enrollReceptionist = (data) =>
  api.post("/admin/enroll/receptionist", data);

export const getDoctors = () => api.get("/admin/doctors");

export const getReceptionists = () => api.get("/admin/receptionists");

export const getPatients = () => api.get("/admin/patients");

export const blockUser = (id) => api.patch(`/admin/block/${id}`);

export const unblockUser = (id) => api.patch(`/admin/unblock/${id}`);
