import { useEffect, useState } from "react";
import api from "../api/axios";
import { showError,showInfo,showSuccess } from "../utils/toast";

export default function useUsers() {
    const [users, setUsers] = useState([]);
    const [isloading, setIsloading]=useState([false]);
    
    useEffect(() => {
        async function fetchUsers() {
            setIsloading(true)
            try{
                showInfo("fetching users....");
                const response=await api.get("/users");
                setUsers(response.data);
                showSuccess("users loaded successfully");
            }catch(error){
                showError("Failed to fetch users");
                console.error(error);
            } finally{
                setIsloading(false);
            }
            // const response = await api.get("/users");
            // setUsers(response.data); // no manual JSON converstaion
        }

        fetchUsers();
    }, []);
    return {users,isloading};
}