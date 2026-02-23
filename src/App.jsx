import { Toaster } from "react-hot-toast";
import useUsers from "./hooks/useUsers";
import "./App.css";

export default function App() {
  const { users, isLoading } = useUsers(); 

  return (
    <div>
      <Toaster position="top-right" />

      <h1>Axios instance demo</h1>
      <h3>User list</h3>

      {isLoading ? (
         <div className="loader-container">
         <div className="spinner"></div>
         </div>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}



