import API from "./api";

export const getAllOpportunities = async() => {
    return await API.get("/opportunities");
};

export const getAllApplications = async() => {
    return await API.get("/applications");
};